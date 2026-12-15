"use client";

/**
 * BachatCard.pk Admin Panel — /admin
 *
 * Honest note: on static hosting (GitHub Pages) this panel works only
 * in this browser. The password hash is saved in localStorage (local
 * lock), edits stay in a draft overlay, and publishing happens via an
 * exported JSON that Muse/developer merges into data.ts and pushes.
 * Real server auth + live publishing will come with paid hosting.
 * No fake "published" messages.
 */

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import {
  banks as baseBanks,
  cards as baseCards,
  categories,
  cities,
  merchants as baseMerchants,
  offers as baseOffers,
  formatDate,
  formatRs,
  type Bank,
  type BankCard,
  type Merchant,
  type Offer,
} from "@/lib/data";

const PW_KEY = "bachatcard:admin-password-hash";
const SESSION_KEY = "bachatcard:admin-session";
const ATTEMPTS_KEY = "bachatcard:admin-login-attempts";
const SESSION_MAX_MS = 2 * 60 * 60 * 1000; // 2 ghantay baad dobara login
const MAX_ATTEMPTS = 5;
const DRAFT_KEY = "bachatcard:admin-draft";
const STATUS_KEY = "bachatcard:admin-inbox-status";

type Draft = {
  offers: Offer[];
  merchants: Merchant[];
  banks: Bank[];
  cards: BankCard[];
  updatedAt: string;
};

type Tab = "dashboard" | "deals" | "merchants" | "banks" | "inbox" | "publish" | "settings";

const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v)) as T;
const slugify = (s: string) =>
  s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

const toHex = (buf: ArrayBuffer | Uint8Array) =>
  [...new Uint8Array(buf as ArrayBuffer)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
const fromHex = (hex: string) =>
  new Uint8Array(hex.match(/.{2}/g)?.map((h) => parseInt(h, 16)) ?? []);

/**
 * Password hashing: PBKDF2 (WebCrypto) salt + 210,000 iterations ke saath.
 * Purana format (seedha SHA-256 hex) bhi pehchana jata hai aur sahi login
 * par khud-ba-khud naye format mein badal jata hai (migration).
 */
const PBKDF2_ITERATIONS = 210_000;

async function pbkdf2(password: string, salt: Uint8Array, iterations: number) {
  const key = await crypto.subtle.importKey(
    "raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]
  );
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: salt as BufferSource, iterations },
    key, 256
  );
  return toHex(bits);
}

async function hashPassword(password: string): Promise<string> {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const hash = await pbkdf2(password, salt, PBKDF2_ITERATIONS);
  return `pbkdf2$${PBKDF2_ITERATIONS}$${toHex(salt)}$${hash}`;
}

/** Constant-time muqabla — timing se hash ka andaza na lag sakay. */
function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function verifyPassword(password: string): Promise<boolean> {
  const stored = localStorage.getItem(PW_KEY) ?? "";
  if (stored.startsWith("pbkdf2$")) {
    const [, iter, saltHex, hash] = stored.split("$");
    const candidate = await pbkdf2(password, fromHex(saltHex), Number(iter) || PBKDF2_ITERATIONS);
    return safeEqual(candidate, hash);
  }
  // Purana SHA-256 format — sahi ho to naye PBKDF2 format mein migrate kar dein.
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(password));
  if (!safeEqual(toHex(buf), stored)) return false;
  localStorage.setItem(PW_KEY, await hashPassword(password));
  return true;
}

/* Login throttling: 5 ghalat koshishon par lock, har lock pehle se lamba. */
type Attempts = { fails: number; lockedUntil: number };
function loadAttempts(): Attempts {
  try {
    const raw = JSON.parse(localStorage.getItem(ATTEMPTS_KEY) ?? "null") as Attempts | null;
    if (raw && typeof raw.fails === "number") return raw;
  } catch { /* ignore */ }
  return { fails: 0, lockedUntil: 0 };
}
function recordFail(): Attempts {
  const a = loadAttempts();
  a.fails += 1;
  if (a.fails >= MAX_ATTEMPTS) {
    const lockMinutes = Math.min(60, 5 * 2 ** Math.floor(a.fails / MAX_ATTEMPTS - 1));
    a.lockedUntil = Date.now() + lockMinutes * 60 * 1000;
  }
  localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(a));
  return a;
}
function clearAttempts() { localStorage.removeItem(ATTEMPTS_KEY); }

function sessionValid(): boolean {
  const raw = sessionStorage.getItem(SESSION_KEY);
  if (!raw) return false;
  const started = Number(raw);
  if (!Number.isFinite(started) || Date.now() - started > SESSION_MAX_MS) {
    sessionStorage.removeItem(SESSION_KEY);
    return false;
  }
  return true;
}

function diffCount<T extends { slug?: string; id?: string }>(base: T[], draft: T[]): number {
  const key = (x: T) => x.id ?? x.slug ?? "";
  const b = new Map(base.map((x) => [key(x), JSON.stringify(x)]));
  const d = new Map(draft.map((x) => [key(x), JSON.stringify(x)]));
  let n = 0;
  for (const [k, v] of d) if (b.get(k) !== v) n++;
  for (const k of b.keys()) if (!d.has(k)) n++;
  return n;
}

const inputCls =
  "min-h-11 w-full rounded-xl border border-sage bg-paper px-3 py-2.5 text-sm outline-none focus:border-emerald";
const labelCls = "block text-xs font-bold uppercase tracking-wide text-ink/70 mb-1";
const btnGold =
  "min-h-11 rounded-full bg-gold px-4 py-2.5 text-sm font-bold text-pine transition hover:brightness-105 disabled:opacity-50";
const btnGreen =
  "min-h-11 rounded-full bg-pine px-4 py-2.5 text-sm font-bold text-cream transition hover:bg-emerald disabled:opacity-50";
const btnGhost =
  "rounded-full border border-sage bg-paper px-3 py-1.5 text-xs font-bold transition hover:border-emerald";

type InboxItem = Record<string, unknown> & { savedAt?: string };
type InboxKind = "orders" | "alerts" | "reports" | "feedback";
const INBOX_KEYS: Record<InboxKind, string> = {
  orders: "bachatcard:orders",
  alerts: "bachatcard:alerts",
  reports: "bachatcard:reports",
  feedback: "bachatcard:feedback",
};

const FEEDBACK_CHIP_LABELS: Record<string, string> = {
  "deals-achi": "Deals achi hain",
  "website-tez": "Website tez hai",
  "deal-na-mili": "Deal nahi mili",
  "kuch-ghalat": "Kuch ghalat hai",
};

function loadInbox(kind: InboxKind): InboxItem[] {  try {
    const raw = localStorage.getItem(INBOX_KEYS[kind]);
    return raw ? (JSON.parse(raw) as InboxItem[]) : [];
  } catch {
    return [];
  }
}

export default function AdminPanel() {
  const ready = useSyncExternalStore(() => () => {}, () => true, () => false);
  const [hasPassword, setHasPassword] = useState(
    () => typeof window !== "undefined" && !!localStorage.getItem(PW_KEY)
  );
  const [authed, setAuthed] = useState(
    () => typeof window !== "undefined" && sessionValid()
  );
  const [tab, setTab] = useState<Tab>("dashboard");
  const [draft, setDraft] = useState<Draft | null>(() => {
    if (typeof window === "undefined") return null;
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      return raw ? (JSON.parse(raw) as Draft) : null;
    } catch { return null; }
  });
  const [notice, setNotice] = useState("");

  // Session timeout: 2 ghantay baad khud logout (tab khula reh jaye tab bhi).
  useEffect(() => {
    if (!authed) return;
    const t = setInterval(() => {
      if (!sessionValid()) setAuthed(false);
    }, 60_000);
    return () => clearInterval(t);
  }, [authed]);

  const data: Draft = draft ?? {
    offers: baseOffers, merchants: baseMerchants, banks: baseBanks, cards: baseCards,
    updatedAt: "",
  };

  const changes = useMemo(
    () =>
      draft
        ? diffCount(baseOffers, draft.offers) +
          diffCount(baseMerchants, draft.merchants) +
          diffCount(baseBanks, draft.banks) +
          diffCount(baseCards, draft.cards)
        : 0,
    [draft]
  );

  function saveDraft(next: Omit<Draft, "updatedAt">) {
    const d: Draft = { ...next, updatedAt: new Date().toISOString() };
    localStorage.setItem(DRAFT_KEY, JSON.stringify(d));
    setDraft(d);
  }
  const update = (patch: Partial<Omit<Draft, "updatedAt">>) =>
    saveDraft({
      offers: data.offers, merchants: data.merchants,
      banks: data.banks, cards: data.cards, ...patch,
    });

  if (!ready) return <main className="mx-auto max-w-3xl px-4 py-20 text-center">Loading…</main>;

  if (!authed)
    return (
      <LoginGate
        hasPassword={hasPassword}
        onDone={() => { setHasPassword(true); setAuthed(true); }}
      />
    );

  const tabs: { id: Tab; label: string }[] = [
    { id: "dashboard", label: "Dashboard" },
    { id: "deals", label: "Deals" },
    { id: "merchants", label: "Merchants" },
    { id: "banks", label: "Banks & Cards" },
    { id: "inbox", label: "Orders / Alerts / Reports / Feedback" },
    { id: "publish", label: `Publish${changes ? ` (${changes})` : ""}` },
    { id: "settings", label: "Password" },
  ];

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-emerald">BachatCard.pk</p>
          <h1 className="font-display text-4xl font-bold">Admin Panel</h1>
          <p className="mt-1 text-sm text-ink/70">
            {changes > 0
              ? `Draft has ${changes} change(s) — export to publish.`
              : "No draft changes — showing live data."}
          </p>
        </div>
        <button
          className={btnGhost}
          onClick={() => { sessionStorage.removeItem(SESSION_KEY); setAuthed(false); }}
        >
          Logout
        </button>
      </header>

      <nav className="mt-6 flex gap-2 overflow-x-auto pb-1" aria-label="Admin sections">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-bold transition ${
              tab === t.id ? "bg-pine text-cream" : "border border-sage bg-paper hover:border-emerald"
            }`}
          >
            {t.label}
          </button>
        ))}
      </nav>

      {notice && (
        <p className="mt-4 rounded-xl border border-gold bg-gold/15 px-4 py-3 text-sm font-semibold" role="status">
          {notice}
        </p>
      )}

      <div className="mt-6">
        {tab === "dashboard" && <Dashboard data={data} go={setTab} />}
        {tab === "deals" && (
          <DealsManager data={data} update={update} notify={setNotice} />
        )}
        {tab === "merchants" && (
          <MerchantsManager data={data} update={update} notify={setNotice} />
        )}
        {tab === "banks" && <BanksManager data={data} update={update} notify={setNotice} />}
        {tab === "inbox" && <Inbox notify={setNotice} />}
        {tab === "publish" && (
          <Publish
            data={data}
            changes={changes}
            hasDraft={!!draft}
            onImport={(d) => { saveDraft(d); setNotice("JSON imported — draft updated."); }}
            onDiscard={() => {
              localStorage.removeItem(DRAFT_KEY);
              setDraft(null);
              setNotice("Draft discarded — back to live data.");
            }}
          />
        )}
        {tab === "settings" && <PasswordSettings notify={setNotice} />}
      </div>
    </main>
  );
}

function LoginGate({ hasPassword, onDone }: { hasPassword: boolean; onDone: () => void }) {
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [err, setErr] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!hasPassword) {
      if (pw.length < 8) return setErr("Password must be at least 8 characters.");
      if (pw !== pw2) return setErr("Passwords do not match.");
      localStorage.setItem(PW_KEY, await hashPassword(pw));
    } else {
      const attempts = loadAttempts();
      if (Date.now() < attempts.lockedUntil) {
        const mins = Math.ceil((attempts.lockedUntil - Date.now()) / 60000);
        return setErr(`Too many wrong attempts — try again in ${mins} minute(s).`);
      }
      if (!(await verifyPassword(pw))) {
        const a = recordFail();
        if (Date.now() < a.lockedUntil) {
          const mins = Math.ceil((a.lockedUntil - Date.now()) / 60000);
          return setErr(`Too many wrong attempts — locked for ${mins} minute(s).`);
        }
        return setErr(
          `Incorrect password. ${Math.max(0, MAX_ATTEMPTS - a.fails)} attempt(s) left before lock.`
        );
      }
      clearAttempts();
    }
    sessionStorage.setItem(SESSION_KEY, String(Date.now()));
    onDone();
  }

  return (
    <main className="mx-auto flex min-h-[70vh] w-full max-w-md flex-col justify-center px-4 py-16">
      <div className="rounded-3xl border border-sage bg-paper p-8 shadow-[0_24px_50px_-24px_rgba(6,63,39,0.35)]">
        <p className="text-xs font-bold uppercase tracking-widest text-emerald">BachatCard.pk</p>
        <h1 className="mt-1 font-display text-3xl font-bold">Admin Panel</h1>
        <p className="mt-2 text-sm text-ink/70">
          {hasPassword
            ? "Enter your password to continue."
            : "First time here — set your admin password. It will be saved hashed in this browser."}
        </p>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <div>
            <label className={labelCls} htmlFor="admin-pw">Password</label>
            <input id="admin-pw" type="password" autoComplete={hasPassword ? "current-password" : "new-password"}
              className={inputCls} value={pw} onChange={(e) => setPw(e.target.value)} required />
          </div>
          {!hasPassword && (
            <div>
              <label className={labelCls} htmlFor="admin-pw2">Confirm password</label>
              <input id="admin-pw2" type="password" autoComplete="new-password"
                className={inputCls} value={pw2} onChange={(e) => setPw2(e.target.value)} required />
            </div>
          )}
          {err && <p className="text-sm font-semibold text-clay" role="alert">{err}</p>}
          <button className={`${btnGold} w-full`} type="submit">
            {hasPassword ? "Log in" : "Set password and start"}
          </button>
        </form>
        <p className="mt-5 rounded-xl bg-mint px-3 py-2 text-xs leading-relaxed text-ink/75">
          Please note: on static hosting this is only a local lock in this browser — real
          server security will come with paid hosting. If you forget the password, clear
          browser data to set a new one (the draft will also be cleared).
        </p>
      </div>
    </main>
  );
}

/* ------------------------------ Dashboard ------------------------------ */

function Dashboard({ data, go }: { data: Draft; go: (t: Tab) => void }) {
  const cityCount = new Set(
    data.merchants.flatMap((m) => m.cities.filter((c) => c !== "*"))
  ).size;
  const today = new Date();
  const in30 = new Date(today.getTime() + 30 * 864e5);
  const expiring = data.offers
    .filter((o) => o.expiry && new Date(o.expiry) >= today && new Date(o.expiry) <= in30)
    .sort((a, b) => (a.expiry! < b.expiry! ? -1 : 1));
  const expired = data.offers.filter((o) => o.expiry && new Date(o.expiry) < today);
  const recent = [...data.offers]
    .sort((a, b) => (a.lastChecked < b.lastChecked ? 1 : -1))
    .slice(0, 8);
  const merchantName = (slug: string) => data.merchants.find((m) => m.slug === slug)?.name ?? slug;
  const bankName = (slug: string) => data.banks.find((b) => b.slug === slug)?.short ?? slug;

  const byCategory = categories.map((c) => ({
    name: c.name,
    n: data.offers.filter(
      (o) => data.merchants.find((m) => m.slug === o.merchantSlug)?.categorySlug === c.slug
    ).length,
  })).sort((a, b) => b.n - a.n);
  const byBank = data.banks
    .map((b) => ({ name: b.short, n: data.offers.filter((o) => o.bankSlug === b.slug).length }))
    .sort((a, b) => b.n - a.n)
    .slice(0, 10);
  const inboxCounts = (["orders", "alerts", "reports", "feedback"] as InboxKind[]).map(
    (k) => loadInbox(k).length
  );

  const stats = [
    { label: "Verified deals", value: data.offers.length },
    { label: "Merchants", value: data.merchants.length },
    { label: "Banks / wallets", value: data.banks.length },
    { label: "Cards", value: data.cards.length },
    { label: "Cities with deals", value: cityCount },
  ];

  return (
    <div className="space-y-8">
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-sage bg-paper p-4">
            <p className="font-display text-3xl font-bold text-pine">{s.value}</p>
            <p className="text-xs font-bold uppercase tracking-wide text-ink/70">{s.label}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <Bars title="Deals by category" rows={byCategory} />
        <Bars title="Deals by bank (top 10)" rows={byBank} />
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-sage bg-paper p-5">
          <h2 className="font-display text-xl font-bold">
            Deals expiring soon ({expiring.length})
          </h2>
          {expired.length > 0 && (
            <p className="mt-1 text-sm font-semibold text-clay">
              {expired.length} deal(s) have already expired — check them in the Deals tab.
            </p>
          )}
          {expiring.length === 0 ? (
            <p className="mt-2 text-sm text-ink/70">No deals expire in the next 30 days.</p>
          ) : (
            <ul className="mt-3 space-y-2 text-sm">
              {expiring.slice(0, 10).map((o) => (
                <li key={o.id} className="flex justify-between gap-3 border-b border-sage/60 pb-2">
                  <span>{merchantName(o.merchantSlug)} · {bankName(o.bankSlug)} · {o.discount}% off</span>
                  <span className="font-bold text-clay">{formatDate(o.expiry!)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="rounded-2xl border border-sage bg-paper p-5">
          <h2 className="font-display text-xl font-bold">Recently checked</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {recent.map((o) => (
              <li key={o.id} className="flex justify-between gap-3 border-b border-sage/60 pb-2">
                <span>{merchantName(o.merchantSlug)} · {bankName(o.bankSlug)} · {o.discount}% off</span>
                <span className="text-ink/70">{formatDate(o.lastChecked)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="rounded-2xl border border-sage bg-paper p-5">
        <h2 className="font-display text-xl font-bold">Pending items (demo data in this browser)</h2>
        <p className="mt-1 text-sm text-ink/70">
          Orders: <b>{inboxCounts[0]}</b> · Alerts: <b>{inboxCounts[1]}</b> · Error reports:{" "}
          <b>{inboxCounts[2]}</b> · Feedback: <b>{inboxCounts[3]}</b>
        </p>
        <button className={`${btnGreen} mt-3`} onClick={() => go("inbox")}>Open inbox</button>
      </section>
    </div>
  );
}

function Bars({ title, rows }: { title: string; rows: { name: string; n: number }[] }) {
  const max = Math.max(1, ...rows.map((r) => r.n));
  return (
    <div className="rounded-2xl border border-sage bg-paper p-5">
      <h2 className="font-display text-xl font-bold">{title}</h2>
      <div className="mt-4 space-y-2.5">
        {rows.map((r) => (
          <div key={r.name} className="grid grid-cols-[150px_1fr_40px] items-center gap-2 text-sm">
            <span className="truncate font-semibold">{r.name}</span>
            <span className="h-3 overflow-hidden rounded-full bg-mint">
              <span className="block h-full rounded-full bg-emerald" style={{ width: `${(r.n / max) * 100}%` }} />
            </span>
            <span className="text-right font-bold">{r.n}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------ Deals ------------------------------ */

type OfferForm = {
  id: string; merchantSlug: string; bankSlug: string; cardSlug: string;
  discount: string; cap: string; days: string; expiry: string; note: string;
};
const emptyOffer = (data: Draft): OfferForm => ({
  id: "", merchantSlug: data.merchants[0]?.slug ?? "", bankSlug: data.banks[0]?.slug ?? "",
  cardSlug: "", discount: "", cap: "", days: "Rozana", expiry: "", note: "",
});

function DealsManager({
  data, update, notify,
}: {
  data: Draft;
  update: (p: Partial<Omit<Draft, "updatedAt">>) => void;
  notify: (s: string) => void;
}) {
  const [q, setQ] = useState("");
  const [bank, setBank] = useState("");
  const [cat, setCat] = useState("");
  const [city, setCity] = useState("");
  const [form, setForm] = useState<OfferForm | null>(null);
  const [err, setErr] = useState("");
  const [shown, setShown] = useState(50);

  const merchantOf = (slug: string) => data.merchants.find((m) => m.slug === slug);
  const filtered = data.offers.filter((o) => {
    const m = merchantOf(o.merchantSlug);
    if (bank && o.bankSlug !== bank) return false;
    if (cat && m?.categorySlug !== cat) return false;
    if (city && !(m?.cities.includes(city) || m?.cities.includes("*"))) return false;
    if (q) {
      const hay = `${m?.name ?? ""} ${data.banks.find((b) => b.slug === o.bankSlug)?.name ?? ""} ${
        data.cards.find((c) => c.slug === o.cardSlug)?.name ?? ""}`.toLowerCase();
      if (!hay.includes(q.toLowerCase())) return false;
    }
    return true;
  });

  function save(e: React.FormEvent) {
    e.preventDefault();
    if (!form) return;
    const discount = Number(form.discount);
    if (!form.merchantSlug || !form.bankSlug || !form.cardSlug)
      return setErr("Select a merchant, bank and card.");
    if (!Number.isFinite(discount) || discount < 1 || discount > 90)
      return setErr("Discount must be between 1 and 90.");
    const cap = form.cap.trim() === "" ? null : Number(form.cap);
    if (cap !== null && (!Number.isFinite(cap) || cap <= 0))
      return setErr("Leave the cap empty (confirm with bank) or enter a valid amount.");
    const dup = data.offers.find(
      (o) => o.id !== form.id && o.merchantSlug === form.merchantSlug &&
        o.bankSlug === form.bankSlug && o.cardSlug === form.cardSlug &&
        o.discount === discount
    );
    if (dup && !window.confirm("A similar deal already exists (looks like a duplicate). Save anyway?"))
      return;
    const offer: Offer = {
      id: form.id || `offer-admin-${Date.now()}`,
      merchantSlug: form.merchantSlug, bankSlug: form.bankSlug, cardSlug: form.cardSlug,
      discount, cap, days: form.days.trim() || "Bank se confirm karein",
      expiry: form.expiry || null,
      lastChecked: new Date().toISOString().slice(0, 10),
      note: form.note.trim(),
    };
    update({
      offers: form.id
        ? data.offers.map((o) => (o.id === form.id ? offer : o))
        : [offer, ...data.offers],
    });
    setForm(null); setErr("");
    notify(form.id ? "Deal updated (in draft)." : "New deal added to draft.");
  }

  const bankCards = form ? data.cards.filter((c) => c.bankSlug === form.bankSlug) : [];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2">
        <input className={`${inputCls} max-w-xs`} placeholder="Search merchant, bank or card…"
          value={q} onChange={(e) => { setQ(e.target.value); setShown(50); }} aria-label="Deals search" />
        <select className="rounded-xl border border-sage bg-paper px-3 py-2 text-sm" value={bank}
          onChange={(e) => setBank(e.target.value)} aria-label="Bank filter">
          <option value="">All banks</option>
          {data.banks.map((b) => <option key={b.slug} value={b.slug}>{b.name}</option>)}
        </select>
        <select className="rounded-xl border border-sage bg-paper px-3 py-2 text-sm" value={cat}
          onChange={(e) => setCat(e.target.value)} aria-label="Category filter">
          <option value="">All categories</option>
          {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
        </select>
        <select className="rounded-xl border border-sage bg-paper px-3 py-2 text-sm" value={city}
          onChange={(e) => setCity(e.target.value)} aria-label="City filter">
          <option value="">All cities</option>
          {cities.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
        </select>
        <button className={`${btnGold} ml-auto`} onClick={() => { setForm(emptyOffer(data)); setErr(""); }}>
          + New deal
        </button>
      </div>
      <p className="text-sm text-ink/70">{filtered.length} deals found.</p>

      {form && (
        <form onSubmit={save} className="grid gap-4 rounded-2xl border-2 border-gold bg-paper p-5 sm:grid-cols-2 lg:grid-cols-3">
          <h2 className="font-display text-xl font-bold sm:col-span-2 lg:col-span-3">
            {form.id ? "Edit deal" : "Add new deal"}
          </h2>
          <div>
            <label className={labelCls}>Merchant</label>
            <select className={inputCls} value={form.merchantSlug}
              onChange={(e) => setForm({ ...form, merchantSlug: e.target.value })}>
              {[...data.merchants].sort((a, b) => a.name.localeCompare(b.name))
                .map((m) => <option key={m.slug} value={m.slug}>{m.name}</option>)}
            </select>
          </div>
          <div>
            <label className={labelCls}>Bank / wallet</label>
            <select className={inputCls} value={form.bankSlug}
              onChange={(e) => setForm({ ...form, bankSlug: e.target.value, cardSlug: "" })}>
              {data.banks.map((b) => <option key={b.slug} value={b.slug}>{b.name}</option>)}
            </select>
          </div>
          <div>
            <label className={labelCls}>Card</label>
            <select className={inputCls} value={form.cardSlug} required
              onChange={(e) => setForm({ ...form, cardSlug: e.target.value })}>
              <option value="">Select a card</option>
              {bankCards.map((c) => <option key={c.slug} value={c.slug}>{c.name} ({c.type})</option>)}
            </select>
          </div>
          <div>
            <label className={labelCls}>Discount % (1–90)</label>
            <input className={inputCls} type="number" min={1} max={90} required value={form.discount}
              onChange={(e) => setForm({ ...form, discount: e.target.value })} />
          </div>
          <div>
            <label className={labelCls}>Cap Rs. (empty = confirm with bank)</label>
            <input className={inputCls} type="number" min={1} value={form.cap}
              onChange={(e) => setForm({ ...form, cap: e.target.value })} />
          </div>
          <div>
            <label className={labelCls}>Days</label>
            <input className={inputCls} value={form.days}
              onChange={(e) => setForm({ ...form, days: e.target.value })} />
          </div>
          <div>
            <label className={labelCls}>Expiry (empty = confirm with bank)</label>
            <input className={inputCls} type="date" value={form.expiry}
              onChange={(e) => setForm({ ...form, expiry: e.target.value })} />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Note / source (bank website reference)</label>
            <input className={inputCls} value={form.note} placeholder="Checked on the bank's official website…"
              onChange={(e) => setForm({ ...form, note: e.target.value })} />
          </div>
          {err && <p className="text-sm font-semibold text-clay sm:col-span-2 lg:col-span-3" role="alert">{err}</p>}
          <div className="flex gap-2 sm:col-span-2 lg:col-span-3">
            <button className={btnGreen} type="submit">Save to draft</button>
            <button className={btnGhost} type="button" onClick={() => setForm(null)}>Cancel</button>
          </div>
        </form>
      )}

      <div className="overflow-x-auto rounded-2xl border border-sage bg-paper">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-mint text-xs uppercase tracking-wide">
            <tr>
              <th className="px-4 py-3">Merchant</th><th className="px-4 py-3">Bank / Card</th>
              <th className="px-4 py-3">Off</th><th className="px-4 py-3">Cap</th>
              <th className="px-4 py-3">Days</th><th className="px-4 py-3">Expiry</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.slice(0, shown).map((o) => (
              <tr key={o.id} className="border-t border-sage/60">
                <td className="px-4 py-2.5 font-semibold">{merchantOf(o.merchantSlug)?.name ?? o.merchantSlug}</td>
                <td className="px-4 py-2.5">
                  {data.banks.find((b) => b.slug === o.bankSlug)?.short} ·{" "}
                  {data.cards.find((c) => c.slug === o.cardSlug)?.name}
                </td>
                <td className="px-4 py-2.5 font-bold text-emerald">{o.discount}%</td>
                <td className="px-4 py-2.5">{o.cap ? formatRs(o.cap) : "Confirm with bank"}</td>
                <td className="px-4 py-2.5">{o.days}</td>
                <td className="px-4 py-2.5">{o.expiry ? formatDate(o.expiry) : "Confirm with bank"}</td>
                <td className="px-4 py-2.5">
                  <div className="flex gap-1.5">
                    <button className={btnGhost} onClick={() => setForm({
                      id: o.id, merchantSlug: o.merchantSlug, bankSlug: o.bankSlug,
                      cardSlug: o.cardSlug, discount: String(o.discount),
                      cap: o.cap ? String(o.cap) : "", days: o.days,
                      expiry: o.expiry ?? "", note: o.note,
                    })}>Edit</button>
                    <button className={btnGhost} onClick={() => {
                      if (window.confirm("Delete this deal from the draft?")) {
                        update({ offers: data.offers.filter((x) => x.id !== o.id) });
                        notify("Deal deleted (in draft).");
                      }
                    }}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {shown < filtered.length && (
        <button className={btnGreen} onClick={() => setShown(shown + 50)}>
          Show more ({filtered.length - shown} remaining)
        </button>
      )}
    </div>
  );
}

/* ------------------------------ Merchants ------------------------------ */

function MerchantsManager({
  data, update, notify,
}: {
  data: Draft;
  update: (p: Partial<Omit<Draft, "updatedAt">>) => void;
  notify: (s: string) => void;
}) {
  const [q, setQ] = useState("");
  const [form, setForm] = useState<Merchant | null>(null);
  const [shown, setShown] = useState(50);
  const list = data.merchants.filter((m) => m.name.toLowerCase().includes(q.toLowerCase()));
  const offerCount = (slug: string) => data.offers.filter((o) => o.merchantSlug === slug).length;

  function save(e: React.FormEvent) {
    e.preventDefault();
    if (!form || !form.name.trim()) return;
    const slug = form.slug || slugify(form.name);
    if (!form.slug && data.merchants.some((m) => m.slug === slug)) {
      notify("A merchant with this name already exists.");
      return;
    }
    const merchant = { ...form, slug };
    update({
      merchants: form.slug
        ? data.merchants.map((m) => (m.slug === slug ? merchant : m))
        : [merchant, ...data.merchants],
    });
    setForm(null);
    notify("Merchant saved to draft.");
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        <input className={`${inputCls} max-w-xs`} placeholder="Search merchants…" value={q}
          onChange={(e) => { setQ(e.target.value); setShown(50); }} aria-label="Merchants search" />
        <button className={`${btnGold} ml-auto`}
          onClick={() => setForm({ slug: "", name: "", categorySlug: categories[0].slug, blurb: "", cities: ["*"] })}>
          + New merchant
        </button>
      </div>
      <p className="text-sm text-ink/70">{list.length} merchants found.</p>

      {form && (
        <form onSubmit={save} className="grid gap-4 rounded-2xl border-2 border-gold bg-paper p-5 sm:grid-cols-2">
          <h2 className="font-display text-xl font-bold sm:col-span-2">
            {form.slug ? "Edit merchant" : "Add new merchant"}
          </h2>
          <div>
            <label className={labelCls}>Name</label>
            <input className={inputCls} required value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div>
            <label className={labelCls}>Category</label>
            <select className={inputCls} value={form.categorySlug}
              onChange={(e) => setForm({ ...form, categorySlug: e.target.value })}>
              {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Cities (Ctrl/Cmd-click to select several; “All Pakistan” is separate)</label>
            <select className={inputCls} multiple size={6}
              value={form.cities}
              onChange={(e) => setForm({ ...form, cities: [...e.target.selectedOptions].map((o) => o.value) })}>
              <option value="*">All Pakistan</option>
              {cities.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Short description (blurb)</label>
            <input className={inputCls} value={form.blurb}
              onChange={(e) => setForm({ ...form, blurb: e.target.value })} />
          </div>
          <div className="flex gap-2 sm:col-span-2">
            <button className={btnGreen} type="submit">Save to draft</button>
            <button className={btnGhost} type="button" onClick={() => setForm(null)}>Cancel</button>
          </div>
        </form>
      )}

      <div className="overflow-x-auto rounded-2xl border border-sage bg-paper">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-mint text-xs uppercase tracking-wide">
            <tr><th className="px-4 py-3">Merchant</th><th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Cities</th><th className="px-4 py-3">Deals</th>
              <th className="px-4 py-3">Actions</th></tr>
          </thead>
          <tbody>
            {list.slice(0, shown).map((m) => (
              <tr key={m.slug} className="border-t border-sage/60">
                <td className="px-4 py-2.5 font-semibold">{m.name}</td>
                <td className="px-4 py-2.5">{categories.find((c) => c.slug === m.categorySlug)?.name}</td>
                <td className="px-4 py-2.5">
                  {m.cities.includes("*") ? "All Pakistan" : m.cities.length + " cities"}
                </td>
                <td className="px-4 py-2.5 font-bold">{offerCount(m.slug)}</td>
                <td className="px-4 py-2.5">
                  <div className="flex gap-1.5">
                    <button className={btnGhost} onClick={() => setForm(clone(m))}>Edit</button>
                    <button className={btnGhost} onClick={() => {
                      const n = offerCount(m.slug);
                      if (n > 0) return notify(`Cannot delete — this merchant has ${n} deal(s). Delete or move those deals first.`);
                      if (window.confirm("Delete this merchant from the draft?")) {
                        update({ merchants: data.merchants.filter((x) => x.slug !== m.slug) });
                        notify("Merchant deleted (in draft).");
                      }
                    }}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {shown < list.length && (
        <button className={btnGreen} onClick={() => setShown(shown + 50)}>Show more</button>
      )}
    </div>
  );
}

/* ------------------------------ Banks & cards ------------------------------ */

function BanksManager({
  data, update, notify,
}: {
  data: Draft;
  update: (p: Partial<Omit<Draft, "updatedAt">>) => void;
  notify: (s: string) => void;
}) {
  const [bankForm, setBankForm] = useState<Bank | null>(null);
  const [cardForm, setCardForm] = useState<BankCard | null>(null);

  return (
    <div className="space-y-8">
      <section>
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-2xl font-bold">Banks / wallets ({data.banks.length})</h2>
          <button className={btnGold}
            onClick={() => setBankForm({ slug: "", name: "", short: "", type: "Conventional", blurb: "" })}>
            + New bank
          </button>
        </div>
        {bankForm && (
          <form className="mt-4 grid gap-4 rounded-2xl border-2 border-gold bg-paper p-5 sm:grid-cols-2"
            onSubmit={(e) => {
              e.preventDefault();
              const slug = bankForm.slug || slugify(bankForm.name);
              if (!bankForm.slug && data.banks.some((b) => b.slug === slug))
                return notify("This bank already exists.");
              const bank = { ...bankForm, slug, short: bankForm.short || bankForm.name };
              update({
                banks: bankForm.slug
                  ? data.banks.map((b) => (b.slug === slug ? bank : b))
                  : [...data.banks, bank],
              });
              setBankForm(null); notify("Bank saved to draft.");
            }}>
            <div><label className={labelCls}>Full name</label>
              <input className={inputCls} required value={bankForm.name}
                onChange={(e) => setBankForm({ ...bankForm, name: e.target.value })} /></div>
            <div><label className={labelCls}>Short name</label>
              <input className={inputCls} value={bankForm.short}
                onChange={(e) => setBankForm({ ...bankForm, short: e.target.value })} /></div>
            <div><label className={labelCls}>Type</label>
              <select className={inputCls} value={bankForm.type}
                onChange={(e) => setBankForm({ ...bankForm, type: e.target.value as Bank["type"] })}>
                <option>Conventional</option><option>Islamic</option><option>Wallet</option>
              </select></div>
            <div><label className={labelCls}>Description</label>
              <input className={inputCls} value={bankForm.blurb}
                onChange={(e) => setBankForm({ ...bankForm, blurb: e.target.value })} /></div>
            <div className="flex gap-2 sm:col-span-2">
              <button className={btnGreen} type="submit">Save</button>
              <button className={btnGhost} type="button" onClick={() => setBankForm(null)}>Cancel</button>
            </div>
          </form>
        )}
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {data.banks.map((b) => (
            <div key={b.slug} className="rounded-2xl border border-sage bg-paper p-4">
              <p className="font-display text-lg font-bold">{b.name}</p>
              <p className="text-xs font-bold uppercase tracking-wide text-ink/70">
                {b.type} · {data.cards.filter((c) => c.bankSlug === b.slug).length} cards ·{" "}
                {data.offers.filter((o) => o.bankSlug === b.slug).length} deals
              </p>
              <button className={`${btnGhost} mt-3`} onClick={() => setBankForm(clone(b))}>Edit</button>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-2xl font-bold">Cards ({data.cards.length})</h2>
          <button className={btnGold}
            onClick={() => setCardForm({ slug: "", bankSlug: data.banks[0]?.slug ?? "", name: "", type: "Debit" })}>
            + New card
          </button>
        </div>
        {cardForm && (
          <form className="mt-4 grid gap-4 rounded-2xl border-2 border-gold bg-paper p-5 sm:grid-cols-3"
            onSubmit={(e) => {
              e.preventDefault();
              const slug = cardForm.slug || `${cardForm.bankSlug}-${slugify(cardForm.name)}`;
              if (!cardForm.slug && data.cards.some((c) => c.slug === slug))
                return notify("This card already exists.");
              const card = { ...cardForm, slug };
              update({
                cards: cardForm.slug
                  ? data.cards.map((c) => (c.slug === slug ? card : c))
                  : [...data.cards, card],
              });
              setCardForm(null); notify("Card saved to draft.");
            }}>
            <div><label className={labelCls}>Bank</label>
              <select className={inputCls} value={cardForm.bankSlug}
                onChange={(e) => setCardForm({ ...cardForm, bankSlug: e.target.value })}>
                {data.banks.map((b) => <option key={b.slug} value={b.slug}>{b.name}</option>)}
              </select></div>
            <div><label className={labelCls}>Card name</label>
              <input className={inputCls} required value={cardForm.name}
                onChange={(e) => setCardForm({ ...cardForm, name: e.target.value })} /></div>
            <div><label className={labelCls}>Type</label>
              <select className={inputCls} value={cardForm.type}
                onChange={(e) => setCardForm({ ...cardForm, type: e.target.value as BankCard["type"] })}>
                <option>Debit</option><option>Credit</option>
              </select></div>
            <div className="flex gap-2 sm:col-span-3">
              <button className={btnGreen} type="submit">Save</button>
              <button className={btnGhost} type="button" onClick={() => setCardForm(null)}>Cancel</button>
            </div>
          </form>
        )}
        <div className="mt-4 overflow-x-auto rounded-2xl border border-sage bg-paper">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="bg-mint text-xs uppercase tracking-wide">
              <tr><th className="px-4 py-3">Card</th><th className="px-4 py-3">Bank</th>
                <th className="px-4 py-3">Type</th><th className="px-4 py-3">Deals</th>
                <th className="px-4 py-3">Actions</th></tr>
            </thead>
            <tbody>
              {data.cards.map((c) => (
                <tr key={c.slug} className="border-t border-sage/60">
                  <td className="px-4 py-2.5 font-semibold">{c.name}</td>
                  <td className="px-4 py-2.5">{data.banks.find((b) => b.slug === c.bankSlug)?.short}</td>
                  <td className="px-4 py-2.5">{c.type}</td>
                  <td className="px-4 py-2.5 font-bold">
                    {data.offers.filter((o) => o.cardSlug === c.slug).length}
                  </td>
                  <td className="px-4 py-2.5">
                    <button className={btnGhost} onClick={() => setCardForm(clone(c))}>Edit</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

/* ------------------------------ Inbox ------------------------------ */

function Inbox({ notify }: { notify: (s: string) => void }) {
  const [kind, setKind] = useState<InboxKind>("orders");
  const [items, setItems] = useState<InboxItem[]>(() => loadInbox("orders"));
  const [status, setStatus] = useState<Record<string, string>>(() => {
    try { return JSON.parse(localStorage.getItem(STATUS_KEY) ?? "{}"); } catch { return {}; }
  });

  const labels: Record<InboxKind, string> = {
    orders: "Orders", alerts: "Deal alerts", reports: "Error reports", feedback: "Feedback",
  };

  function switchKind(k: InboxKind) { setKind(k); setItems(loadInbox(k)); }
  function removeItem(originalIndex: number) {
    const next = items.filter((_, i) => i !== originalIndex);
    localStorage.setItem(INBOX_KEYS[kind], JSON.stringify(next));
    setItems(next);
    notify("Deleted.");
  }
  function mark(id: string, value: string) {
    const next = { ...status, [id]: value };
    localStorage.setItem(STATUS_KEY, JSON.stringify(next));
    setStatus(next);
  }
  function exportCsv() {
    if (!items.length) return notify("Nothing to export.");
    const keys = [...new Set(items.flatMap((i) => Object.keys(i)))];
    // CSV injection se hifazat: =,+,-,@ se shuru honay wali value ko
    // spreadsheet formula na samjhay, is liye aagay apostrophe lagayein.
    const esc = (v: unknown) => {
      let text = String(v ?? "");
      if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
      return `"${text.replace(/"/g, '""')}"`;
    };
    const csv = [keys.join(","), ...items.map((i) =>
      keys.map((k) => esc(typeof i[k] === "object" ? JSON.stringify(i[k]) : i[k])).join(",")
    )].join("\n");
    download(new Blob([csv], { type: "text/csv" }), `bachatcard-${kind}.csv`);
    notify("CSV downloaded.");
  }

  return (
    <div className="space-y-5">
      <p className="rounded-xl bg-mint px-4 py-3 text-sm text-ink/80">
        On static hosting, orders/alerts/reports/feedback are saved only in this browser
        (demo data). With paid hosting they will come from the server.
      </p>
      <div className="flex flex-wrap gap-2">
        {(Object.keys(labels) as InboxKind[]).map((k) => (
          <button key={k} onClick={() => switchKind(k)}
            className={`rounded-full px-4 py-2 text-sm font-bold ${
              kind === k ? "bg-pine text-cream" : "border border-sage bg-paper"}`}>
            {labels[k]} ({loadInbox(k).length})
          </button>
        ))}
        <button className={`${btnGold} ml-auto`} onClick={exportCsv}>CSV export</button>
      </div>

      {kind === "feedback" && items.length > 0 && (() => {
        const rated = items.filter((i) => typeof i.rating === "number");
        const avg = rated.length
          ? (rated.reduce((s, i) => s + Number(i.rating), 0) / rated.length).toFixed(1)
          : null;
        return (
          <section className="flex flex-wrap items-center gap-x-8 gap-y-2 rounded-2xl border border-sage bg-paper p-5">
            <div>
              <p className="font-display text-3xl font-bold text-pine">
                {avg ? `${avg} ★` : "—"}
              </p>
              <p className="text-xs font-bold uppercase tracking-wide text-ink/70">
                Average rating ({rated.length} rated)
              </p>
            </div>
            <div>
              <p className="font-display text-3xl font-bold text-pine">{items.length}</p>
              <p className="text-xs font-bold uppercase tracking-wide text-ink/70">
                Total feedback
              </p>
            </div>
          </section>
        );
      })()}

      {items.length === 0 ? (
        <p className="rounded-2xl border border-sage bg-paper p-6 text-sm text-ink/70">
          No {labels[kind].toLowerCase()} yet (in this browser).
        </p>
      ) : (
        <div className="space-y-3">
          {items.map((item, originalIndex) => ({ item, originalIndex })).reverse().map(({ item, originalIndex }) => {
            const i = originalIndex;
            const id = `${kind}-${item.savedAt ?? i}`;
            const done = status[id] === "done";
            return (
              <article key={id} className={`rounded-2xl border bg-paper p-4 ${done ? "border-sage opacity-60" : "border-gold"}`}>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <p className="text-xs font-bold uppercase tracking-wide text-ink/70">
                    {item.savedAt ? new Date(String(item.savedAt)).toLocaleString("en-GB") : "No date"}
                    {" · "}{done ? "Done" : "New"}
                  </p>
                  <div className="flex gap-1.5">
                    <button className={btnGhost} onClick={() => mark(id, done ? "new" : "done")}>
                      {done ? "Mark as new" : "Mark as done"}
                    </button>
                    {kind === "feedback" && (
                      <button
                        className={btnGhost}
                        onClick={() => {
                          if (window.confirm("Delete this feedback?")) removeItem(originalIndex);
                        }}
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </div>
                {kind === "feedback" ? (
                  <div className="mt-2 space-y-2 text-sm">
                    <p className="text-lg leading-none" aria-label={`Rating ${item.rating ?? "none"} of 5`}>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <span key={n} className={Number(item.rating) >= n ? "text-gold-deep" : "text-sage"}>
                          ★
                        </span>
                      ))}
                      {typeof item.rating === "number" && (
                        <span className="ml-2 text-sm font-bold text-pine">{String(item.rating)}/5</span>
                      )}
                    </p>
                    {Array.isArray(item.chips) && item.chips.length > 0 && (
                      <p className="flex flex-wrap gap-1.5">
                        {(item.chips as string[]).map((c) => (
                          <span key={c} className="rounded-full bg-mint px-2.5 py-0.5 text-xs font-semibold">
                            {FEEDBACK_CHIP_LABELS[c] ?? c}
                          </span>
                        ))}
                      </p>
                    )}
                    {typeof item.text === "string" && item.text && (
                      <p className="whitespace-pre-wrap">{item.text}</p>
                    )}
                    <p className="text-xs text-ink/70">
                      {typeof item.name === "string" && item.name ? `${item.name} · ` : ""}
                      {typeof item.phone === "string" && item.phone ? `${item.phone} · ` : ""}
                      Page: {typeof item.page === "string" && item.page ? item.page : "—"}
                    </p>
                  </div>
                ) : (
                <dl className="mt-2 grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
                  {Object.entries(item)
                    .filter(([k]) => k !== "savedAt" && k !== "mode")
                    .map(([k, v]) => (
                      <div key={k} className="flex gap-2">
                        <dt className="font-bold capitalize">{k}:</dt>
                        <dd className="break-words">
                          {typeof v === "object" ? JSON.stringify(v) : String(v)}
                        </dd>
                      </div>
                    ))}
                </dl>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

function download(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
}

/* ------------------------------ Publish ------------------------------ */

function Publish({
  data, changes, hasDraft, onImport, onDiscard,
}: {
  data: Draft;
  changes: number;
  hasDraft: boolean;
  onImport: (d: Omit<Draft, "updatedAt">) => void;
  onDiscard: () => void;
}) {
  const [err, setErr] = useState("");
  const [serverDb, setServerDb] = useState(false);
  const [serverPassword, setServerPassword] = useState("");
  const [publishing, setPublishing] = useState(false);
  const [publishMsg, setPublishMsg] = useState("");

  // Server database configured ho to one-click publish dikhayein.
  // Static hosting par ye route hoti hi nahi — kuch nahi dikhta,
  // purana draft/export tareeqa hi rehta hai.
  useEffect(() => {
    let alive = true;
    if (process.env.NEXT_PUBLIC_STATIC_EXPORT === "1") return; // static hosting: no API, no console 404
    fetch(`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/api/admin/status`)
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        if (alive && j?.adminAuth) setServerDb(true);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  async function publishToDatabase() {
    setPublishing(true);
    setPublishMsg("");
    try {
      const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
      const login = await fetch(`${base}/api/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: serverPassword }),
      });
      if (!login.ok) throw new Error("Incorrect server admin password.");
      const res = await fetch(`${base}/api/admin/publish`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          banks: data.banks, cards: data.cards,
          merchants: data.merchants, offers: data.offers,
        }),
      });
      const j = await res.json().catch(() => null);
      if (!res.ok || !j?.ok) throw new Error(j?.error ?? "Publish failed.");
      setServerPassword("");
      setPublishMsg(
        `Published to database: ${j.published.offers} deals, ${j.published.merchants} merchants, ${j.published.banks} banks.`
      );
    } catch (e) {
      setPublishMsg(e instanceof Error ? e.message : "Publish failed.");
    } finally {
      setPublishing(false);
    }
  }

  function exportJson() {
    const payload = {
      exportedAt: new Date().toISOString(),
      stats: {
        offers: data.offers.length, merchants: data.merchants.length,
        banks: data.banks.length, cards: data.cards.length,
      },
      offers: data.offers, merchants: data.merchants,
      banks: data.banks, cards: data.cards,
    };
    download(
      new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" }),
      "bachatcard-data-export.json"
    );
  }

  async function importJson(file: File) {
    try {
      if (file.size > 5 * 1024 * 1024) throw new Error("too-large");
      const parsed = JSON.parse(await file.text()) as Partial<Draft>;
      const isRecordArray = (v: unknown, max: number) =>
        Array.isArray(v) && v.length <= max &&
        v.every((x) => typeof x === "object" && x !== null && !Array.isArray(x));
      if (!isRecordArray(parsed.offers, 20000) || !isRecordArray(parsed.merchants, 10000) ||
          !isRecordArray(parsed.banks, 500) || !isRecordArray(parsed.cards, 2000))
        throw new Error("bad");
      onImport({
        offers: parsed.offers as Offer[], merchants: parsed.merchants as Merchant[],
        banks: parsed.banks as Bank[], cards: parsed.cards as BankCard[],
      });
      setErr("");
    } catch {
      setErr("This does not look like a valid export JSON — it must contain offers/merchants/banks/cards.");
    }
  }

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-sage bg-paper p-6">
        <h2 className="font-display text-2xl font-bold">How publishing works</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed">
          <li>Changes here are saved as a <b>draft</b> — the live website does not change yet.</li>
          <li>Download the <b>export JSON</b> below.</li>
          <li>Send that file to Muse — Muse merges the data and pushes to GitHub,
            then the website updates automatically.</li>
          <li>With paid hosting, this will publish live in one click.</li>
        </ol>
        <p className="mt-4 text-sm">
          Draft changes: <b>{changes}</b> · Deals: <b>{data.offers.length}</b> · Merchants:{" "}
          <b>{data.merchants.length}</b> · Banks: <b>{data.banks.length}</b> · Cards:{" "}
          <b>{data.cards.length}</b>
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <button className={btnGold} onClick={exportJson}>Export for publishing (JSON)</button>
          {hasDraft && (
            <button className={btnGhost}
              onClick={() => window.confirm("Discard all draft changes?") && onDiscard()}>
              Discard draft
            </button>
          )}
        </div>
      </section>

      {serverDb && (
        <section className="rounded-2xl border border-sage bg-paper p-6">
          <h2 className="font-display text-2xl font-bold">Publish to database</h2>
          <p className="mt-2 text-sm text-ink/70">
            Server database is configured. Enter the server admin password to
            publish this draft straight to the database.
          </p>
          <div className="mt-4 flex flex-wrap items-end gap-2">
            <div>
              <label className={labelCls}>Server admin password</label>
              <input type="password" className={inputCls} value={serverPassword}
                autoComplete="current-password"
                onChange={(e) => setServerPassword(e.target.value)} />
            </div>
            <button className={btnGold} disabled={publishing || !serverPassword}
              onClick={publishToDatabase}>
              {publishing ? "Publishing…" : "Publish to database"}
            </button>
          </div>
          {publishMsg && (
            <p className="mt-3 text-sm font-semibold" role="status">{publishMsg}</p>
          )}
        </section>
      )}

      <section className="rounded-2xl border border-sage bg-paper p-6">
        <h2 className="font-display text-2xl font-bold">JSON import (restore)</h2>
        <p className="mt-2 text-sm text-ink/70">
          Select a previously exported file here — the draft will be replaced with it.
        </p>
        <input type="file" accept="application/json" className="mt-4 text-sm" aria-label="Select JSON file"
          onChange={(e) => e.target.files?.[0] && importJson(e.target.files[0])} />
        {err && <p className="mt-2 text-sm font-semibold text-clay" role="alert">{err}</p>}
      </section>
    </div>
  );
}

/* ------------------------------ Password ------------------------------ */

function PasswordSettings({ notify }: { notify: (s: string) => void }) {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [err, setErr] = useState("");

  return (
    <form
      className="max-w-md space-y-4 rounded-2xl border border-sage bg-paper p-6"
      onSubmit={async (e) => {
        e.preventDefault();
        if (!(await verifyPassword(current)))
          return setErr("Current password is incorrect.");
        if (next.length < 8) return setErr("New password must be at least 8 characters.");
        localStorage.setItem(PW_KEY, await hashPassword(next));
        setCurrent(""); setNext(""); setErr("");
        notify("Password changed.");
      }}
    >
      <h2 className="font-display text-2xl font-bold">Change password</h2>
      <div>
        <label className={labelCls}>Current password</label>
        <input type="password" className={inputCls} value={current} required
          onChange={(e) => setCurrent(e.target.value)} autoComplete="current-password" />
      </div>
      <div>
        <label className={labelCls}>New password</label>
        <input type="password" className={inputCls} value={next} required
          onChange={(e) => setNext(e.target.value)} autoComplete="new-password" />
      </div>
      {err && <p className="text-sm font-semibold text-clay" role="alert">{err}</p>}
      <button className={btnGreen} type="submit">Change password</button>
    </form>
  );
}
