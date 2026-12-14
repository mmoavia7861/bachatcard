"use client";

/**
 * BachatCard.pk Admin Panel — /admin
 *
 * Sachai wala note: static hosting (GitHub Pages) par ye panel sirf
 * isi browser mein kaam karta hai. Password ka hash localStorage mein
 * save hota hai (local lock), edits draft overlay mein rehti hain, aur
 * publish export JSON se hota hai jo Muse/developer data.ts mein
 * merge kar ke push karta hai. Asal server auth + live publish paid
 * hosting par aayega. Koi jhoota "live ho gaya" message nahi.
 */

import { useMemo, useState, useSyncExternalStore } from "react";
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

async function sha256(text: string): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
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
  "w-full rounded-xl border border-sage bg-paper px-3 py-2 text-sm outline-none focus:border-emerald";
const labelCls = "block text-xs font-bold uppercase tracking-wide text-ink/60 mb-1";
const btnGold =
  "rounded-full bg-gold px-4 py-2 text-sm font-bold text-pine transition hover:brightness-105 disabled:opacity-50";
const btnGreen =
  "rounded-full bg-pine px-4 py-2 text-sm font-bold text-cream transition hover:bg-emerald disabled:opacity-50";
const btnGhost =
  "rounded-full border border-sage bg-paper px-3 py-1.5 text-xs font-bold transition hover:border-emerald";

type InboxItem = Record<string, unknown> & { savedAt?: string };
type InboxKind = "orders" | "alerts" | "reports";
const INBOX_KEYS: Record<InboxKind, string> = {
  orders: "bachatcard:orders",
  alerts: "bachatcard:alerts",
  reports: "bachatcard:reports",
};

function loadInbox(kind: InboxKind): InboxItem[] {
  try {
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
    () => typeof window !== "undefined" && sessionStorage.getItem(SESSION_KEY) === "1"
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

  if (!ready) return <main className="mx-auto max-w-3xl px-4 py-20 text-center">Load ho raha hai…</main>;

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
    { id: "merchants", label: "Jaghein" },
    { id: "banks", label: "Banks & Cards" },
    { id: "inbox", label: "Orders / Alerts / Reports" },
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
              ? `Draft mein ${changes} tabdeeliyan hain — publish ke liye export karein.`
              : "Koi draft tabdeeli nahi — data live wala hi hai."}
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
            onImport={(d) => { saveDraft(d); setNotice("JSON import ho gaya — draft update kar diya hai."); }}
            onDiscard={() => {
              localStorage.removeItem(DRAFT_KEY);
              setDraft(null);
              setNotice("Draft discard kar diya — wapas live data par hain.");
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
      if (pw.length < 6) return setErr("Password kam az kam 6 haroof ka rakhein.");
      if (pw !== pw2) return setErr("Dono password aik jaisay nahi hain.");
      localStorage.setItem(PW_KEY, await sha256(pw));
    } else if ((await sha256(pw)) !== localStorage.getItem(PW_KEY)) {
      return setErr("Password ghalat hai.");
    }
    sessionStorage.setItem(SESSION_KEY, "1");
    onDone();
  }

  return (
    <main className="mx-auto flex min-h-[70vh] w-full max-w-md flex-col justify-center px-4 py-16">
      <div className="rounded-3xl border border-sage bg-paper p-8 shadow-[0_24px_50px_-24px_rgba(6,63,39,0.35)]">
        <p className="text-xs font-bold uppercase tracking-widest text-emerald">BachatCard.pk</p>
        <h1 className="mt-1 font-display text-3xl font-bold">Admin Panel</h1>
        <p className="mt-2 text-sm text-ink/70">
          {hasPassword
            ? "Password likh kar andar jayein."
            : "Pehli dafa hai — apna admin password set karein. Ye isi browser mein mehfooz (hashed) save hoga."}
        </p>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <div>
            <label className={labelCls} htmlFor="admin-pw">Password</label>
            <input id="admin-pw" type="password" autoComplete={hasPassword ? "current-password" : "new-password"}
              className={inputCls} value={pw} onChange={(e) => setPw(e.target.value)} required />
          </div>
          {!hasPassword && (
            <div>
              <label className={labelCls} htmlFor="admin-pw2">Password dobara likhein</label>
              <input id="admin-pw2" type="password" autoComplete="new-password"
                className={inputCls} value={pw2} onChange={(e) => setPw2(e.target.value)} required />
            </div>
          )}
          {err && <p className="text-sm font-semibold text-clay" role="alert">{err}</p>}
          <button className={`${btnGold} w-full`} type="submit">
            {hasPassword ? "Login karein" : "Password set kar ke shuru karein"}
          </button>
        </form>
        <p className="mt-5 rounded-xl bg-mint px-3 py-2 text-xs leading-relaxed text-ink/75">
          Saaf baat: static hosting par ye sirf isi browser ka local lock hai — asal server
          security paid hosting ke saath aayegi. Password bhool jayein to browser data clear
          kar ke naya set ho sakta hai (draft bhi clear ho jayega).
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
    name: c.urdu,
    n: data.offers.filter(
      (o) => data.merchants.find((m) => m.slug === o.merchantSlug)?.categorySlug === c.slug
    ).length,
  })).sort((a, b) => b.n - a.n);
  const byBank = data.banks
    .map((b) => ({ name: b.short, n: data.offers.filter((o) => o.bankSlug === b.slug).length }))
    .sort((a, b) => b.n - a.n)
    .slice(0, 10);
  const inboxCounts = (["orders", "alerts", "reports"] as InboxKind[]).map(
    (k) => loadInbox(k).length
  );

  const stats = [
    { label: "Verified deals", value: data.offers.length },
    { label: "Jaghein", value: data.merchants.length },
    { label: "Banks / wallets", value: data.banks.length },
    { label: "Cards", value: data.cards.length },
    { label: "Cities (deals wali)", value: cityCount },
  ];

  return (
    <div className="space-y-8">
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-sage bg-paper p-4">
            <p className="font-display text-3xl font-bold text-pine">{s.value}</p>
            <p className="text-xs font-bold uppercase tracking-wide text-ink/60">{s.label}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <Bars title="Category ke hisaab se deals" rows={byCategory} />
        <Bars title="Bank ke hisaab se deals (top 10)" rows={byBank} />
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-sage bg-paper p-5">
          <h2 className="font-display text-xl font-bold">
            Jald khatam honay wali deals ({expiring.length})
          </h2>
          {expired.length > 0 && (
            <p className="mt-1 text-sm font-semibold text-clay">
              {expired.length} deals ki expiry guzar chuki hai — Deals tab mein check karein.
            </p>
          )}
          {expiring.length === 0 ? (
            <p className="mt-2 text-sm text-ink/70">Agly 30 din mein koi deal khatam nahi ho rahi.</p>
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
          <h2 className="font-display text-xl font-bold">Haal hi mein check ki gayi</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {recent.map((o) => (
              <li key={o.id} className="flex justify-between gap-3 border-b border-sage/60 pb-2">
                <span>{merchantName(o.merchantSlug)} · {bankName(o.bankSlug)} · {o.discount}% off</span>
                <span className="text-ink/60">{formatDate(o.lastChecked)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="rounded-2xl border border-sage bg-paper p-5">
        <h2 className="font-display text-xl font-bold">Pending cheezein (isi browser ki demo data)</h2>
        <p className="mt-1 text-sm text-ink/70">
          Orders: <b>{inboxCounts[0]}</b> · Alerts: <b>{inboxCounts[1]}</b> · Ghalti reports:{" "}
          <b>{inboxCounts[2]}</b>
        </p>
        <button className={`${btnGreen} mt-3`} onClick={() => go("inbox")}>Inbox kholein</button>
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
      return setErr("Jagah, bank aur card teeno select karein.");
    if (!Number.isFinite(discount) || discount < 1 || discount > 90)
      return setErr("Discount 1 se 90 ke darmiyan hona chahiye.");
    const cap = form.cap.trim() === "" ? null : Number(form.cap);
    if (cap !== null && (!Number.isFinite(cap) || cap <= 0))
      return setErr("Cap ya to khaali chhodein (bank se confirm karein) ya sahi rakam likhein.");
    const dup = data.offers.find(
      (o) => o.id !== form.id && o.merchantSlug === form.merchantSlug &&
        o.bankSlug === form.bankSlug && o.cardSlug === form.cardSlug &&
        o.discount === discount
    );
    if (dup && !window.confirm("Aisi deal pehle se maujood hai (duplicate lagti hai). Phir bhi save karein?"))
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
    notify(form.id ? "Deal update ho gayi (draft mein)." : "Nayi deal draft mein add ho gayi.");
  }

  const bankCards = form ? data.cards.filter((c) => c.bankSlug === form.bankSlug) : [];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2">
        <input className={`${inputCls} max-w-xs`} placeholder="Jagah, bank ya card dhoondein…"
          value={q} onChange={(e) => { setQ(e.target.value); setShown(50); }} aria-label="Deals search" />
        <select className="rounded-xl border border-sage bg-paper px-3 py-2 text-sm" value={bank}
          onChange={(e) => setBank(e.target.value)} aria-label="Bank filter">
          <option value="">Sab banks</option>
          {data.banks.map((b) => <option key={b.slug} value={b.slug}>{b.name}</option>)}
        </select>
        <select className="rounded-xl border border-sage bg-paper px-3 py-2 text-sm" value={cat}
          onChange={(e) => setCat(e.target.value)} aria-label="Category filter">
          <option value="">Sab categories</option>
          {categories.map((c) => <option key={c.slug} value={c.slug}>{c.urdu}</option>)}
        </select>
        <select className="rounded-xl border border-sage bg-paper px-3 py-2 text-sm" value={city}
          onChange={(e) => setCity(e.target.value)} aria-label="City filter">
          <option value="">Sab cities</option>
          {cities.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
        </select>
        <button className={`${btnGold} ml-auto`} onClick={() => { setForm(emptyOffer(data)); setErr(""); }}>
          + Nayi deal
        </button>
      </div>
      <p className="text-sm text-ink/70">{filtered.length} deals miliं.</p>

      {form && (
        <form onSubmit={save} className="grid gap-4 rounded-2xl border-2 border-gold bg-paper p-5 sm:grid-cols-2 lg:grid-cols-3">
          <h2 className="font-display text-xl font-bold sm:col-span-2 lg:col-span-3">
            {form.id ? "Deal edit karein" : "Nayi deal add karein"}
          </h2>
          <div>
            <label className={labelCls}>Jagah (merchant)</label>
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
              <option value="">Card select karein</option>
              {bankCards.map((c) => <option key={c.slug} value={c.slug}>{c.name} ({c.type})</option>)}
            </select>
          </div>
          <div>
            <label className={labelCls}>Discount % (1–90)</label>
            <input className={inputCls} type="number" min={1} max={90} required value={form.discount}
              onChange={(e) => setForm({ ...form, discount: e.target.value })} />
          </div>
          <div>
            <label className={labelCls}>Cap Rs. (khaali = bank se confirm karein)</label>
            <input className={inputCls} type="number" min={1} value={form.cap}
              onChange={(e) => setForm({ ...form, cap: e.target.value })} />
          </div>
          <div>
            <label className={labelCls}>Din</label>
            <input className={inputCls} value={form.days}
              onChange={(e) => setForm({ ...form, days: e.target.value })} />
          </div>
          <div>
            <label className={labelCls}>Expiry (khaali = bank se confirm karein)</label>
            <input className={inputCls} type="date" value={form.expiry}
              onChange={(e) => setForm({ ...form, expiry: e.target.value })} />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Note / source (bank ki website ka hawala)</label>
            <input className={inputCls} value={form.note} placeholder="Bank ki official website se check ki gayi…"
              onChange={(e) => setForm({ ...form, note: e.target.value })} />
          </div>
          {err && <p className="text-sm font-semibold text-clay sm:col-span-2 lg:col-span-3" role="alert">{err}</p>}
          <div className="flex gap-2 sm:col-span-2 lg:col-span-3">
            <button className={btnGreen} type="submit">Draft mein save karein</button>
            <button className={btnGhost} type="button" onClick={() => setForm(null)}>Cancel</button>
          </div>
        </form>
      )}

      <div className="overflow-x-auto rounded-2xl border border-sage bg-paper">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-mint text-xs uppercase tracking-wide">
            <tr>
              <th className="px-4 py-3">Jagah</th><th className="px-4 py-3">Bank / Card</th>
              <th className="px-4 py-3">Off</th><th className="px-4 py-3">Cap</th>
              <th className="px-4 py-3">Din</th><th className="px-4 py-3">Expiry</th>
              <th className="px-4 py-3">Amal</th>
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
                <td className="px-4 py-2.5">{o.cap ? formatRs(o.cap) : "Confirm karein"}</td>
                <td className="px-4 py-2.5">{o.days}</td>
                <td className="px-4 py-2.5">{o.expiry ? formatDate(o.expiry) : "Confirm karein"}</td>
                <td className="px-4 py-2.5">
                  <div className="flex gap-1.5">
                    <button className={btnGhost} onClick={() => setForm({
                      id: o.id, merchantSlug: o.merchantSlug, bankSlug: o.bankSlug,
                      cardSlug: o.cardSlug, discount: String(o.discount),
                      cap: o.cap ? String(o.cap) : "", days: o.days,
                      expiry: o.expiry ?? "", note: o.note,
                    })}>Edit</button>
                    <button className={btnGhost} onClick={() => {
                      if (window.confirm("Ye deal draft se delete kar dein?")) {
                        update({ offers: data.offers.filter((x) => x.id !== o.id) });
                        notify("Deal delete ho gayi (draft mein).");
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
          Aur dikhayein ({filtered.length - shown} baaki)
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
      notify("Is naam ki jagah pehle se maujood hai.");
      return;
    }
    const merchant = { ...form, slug };
    update({
      merchants: form.slug
        ? data.merchants.map((m) => (m.slug === slug ? merchant : m))
        : [merchant, ...data.merchants],
    });
    setForm(null);
    notify("Jagah draft mein save ho gayi.");
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        <input className={`${inputCls} max-w-xs`} placeholder="Jagah dhoondein…" value={q}
          onChange={(e) => { setQ(e.target.value); setShown(50); }} aria-label="Merchants search" />
        <button className={`${btnGold} ml-auto`}
          onClick={() => setForm({ slug: "", name: "", categorySlug: categories[0].slug, blurb: "", cities: ["*"] })}>
          + Nayi jagah
        </button>
      </div>
      <p className="text-sm text-ink/70">{list.length} jaghein miliं.</p>

      {form && (
        <form onSubmit={save} className="grid gap-4 rounded-2xl border-2 border-gold bg-paper p-5 sm:grid-cols-2">
          <h2 className="font-display text-xl font-bold sm:col-span-2">
            {form.slug ? "Jagah edit karein" : "Nayi jagah add karein"}
          </h2>
          <div>
            <label className={labelCls}>Naam</label>
            <input className={inputCls} required value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div>
            <label className={labelCls}>Category</label>
            <select className={inputCls} value={form.categorySlug}
              onChange={(e) => setForm({ ...form, categorySlug: e.target.value })}>
              {categories.map((c) => <option key={c.slug} value={c.slug}>{c.urdu}</option>)}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Cities (Ctrl/Cmd daba kar kai select karein; “Pura Pakistan” alag hai)</label>
            <select className={inputCls} multiple size={6}
              value={form.cities}
              onChange={(e) => setForm({ ...form, cities: [...e.target.selectedOptions].map((o) => o.value) })}>
              <option value="*">Pura Pakistan</option>
              {cities.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Chhoti si tafseel (blurb)</label>
            <input className={inputCls} value={form.blurb}
              onChange={(e) => setForm({ ...form, blurb: e.target.value })} />
          </div>
          <div className="flex gap-2 sm:col-span-2">
            <button className={btnGreen} type="submit">Draft mein save karein</button>
            <button className={btnGhost} type="button" onClick={() => setForm(null)}>Cancel</button>
          </div>
        </form>
      )}

      <div className="overflow-x-auto rounded-2xl border border-sage bg-paper">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-mint text-xs uppercase tracking-wide">
            <tr><th className="px-4 py-3">Jagah</th><th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Cities</th><th className="px-4 py-3">Deals</th>
              <th className="px-4 py-3">Amal</th></tr>
          </thead>
          <tbody>
            {list.slice(0, shown).map((m) => (
              <tr key={m.slug} className="border-t border-sage/60">
                <td className="px-4 py-2.5 font-semibold">{m.name}</td>
                <td className="px-4 py-2.5">{categories.find((c) => c.slug === m.categorySlug)?.urdu}</td>
                <td className="px-4 py-2.5">
                  {m.cities.includes("*") ? "Pura Pakistan" : m.cities.length + " cities"}
                </td>
                <td className="px-4 py-2.5 font-bold">{offerCount(m.slug)}</td>
                <td className="px-4 py-2.5">
                  <div className="flex gap-1.5">
                    <button className={btnGhost} onClick={() => setForm(clone(m))}>Edit</button>
                    <button className={btnGhost} onClick={() => {
                      const n = offerCount(m.slug);
                      if (n > 0) return notify(`Delete nahi ho sakti — is jagah ki ${n} deals hain. Pehle deals delete ya shift karein.`);
                      if (window.confirm("Ye jagah draft se delete kar dein?")) {
                        update({ merchants: data.merchants.filter((x) => x.slug !== m.slug) });
                        notify("Jagah delete ho gayi (draft mein).");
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
        <button className={btnGreen} onClick={() => setShown(shown + 50)}>Aur dikhayein</button>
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
            + Naya bank
          </button>
        </div>
        {bankForm && (
          <form className="mt-4 grid gap-4 rounded-2xl border-2 border-gold bg-paper p-5 sm:grid-cols-2"
            onSubmit={(e) => {
              e.preventDefault();
              const slug = bankForm.slug || slugify(bankForm.name);
              if (!bankForm.slug && data.banks.some((b) => b.slug === slug))
                return notify("Ye bank pehle se maujood hai.");
              const bank = { ...bankForm, slug, short: bankForm.short || bankForm.name };
              update({
                banks: bankForm.slug
                  ? data.banks.map((b) => (b.slug === slug ? bank : b))
                  : [...data.banks, bank],
              });
              setBankForm(null); notify("Bank draft mein save ho gaya.");
            }}>
            <div><label className={labelCls}>Poora naam</label>
              <input className={inputCls} required value={bankForm.name}
                onChange={(e) => setBankForm({ ...bankForm, name: e.target.value })} /></div>
            <div><label className={labelCls}>Chhota naam</label>
              <input className={inputCls} value={bankForm.short}
                onChange={(e) => setBankForm({ ...bankForm, short: e.target.value })} /></div>
            <div><label className={labelCls}>Qisam</label>
              <select className={inputCls} value={bankForm.type}
                onChange={(e) => setBankForm({ ...bankForm, type: e.target.value as Bank["type"] })}>
                <option>Conventional</option><option>Islamic</option><option>Wallet</option>
              </select></div>
            <div><label className={labelCls}>Tafseel</label>
              <input className={inputCls} value={bankForm.blurb}
                onChange={(e) => setBankForm({ ...bankForm, blurb: e.target.value })} /></div>
            <div className="flex gap-2 sm:col-span-2">
              <button className={btnGreen} type="submit">Save karein</button>
              <button className={btnGhost} type="button" onClick={() => setBankForm(null)}>Cancel</button>
            </div>
          </form>
        )}
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {data.banks.map((b) => (
            <div key={b.slug} className="rounded-2xl border border-sage bg-paper p-4">
              <p className="font-display text-lg font-bold">{b.name}</p>
              <p className="text-xs font-bold uppercase tracking-wide text-ink/55">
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
            + Naya card
          </button>
        </div>
        {cardForm && (
          <form className="mt-4 grid gap-4 rounded-2xl border-2 border-gold bg-paper p-5 sm:grid-cols-3"
            onSubmit={(e) => {
              e.preventDefault();
              const slug = cardForm.slug || `${cardForm.bankSlug}-${slugify(cardForm.name)}`;
              if (!cardForm.slug && data.cards.some((c) => c.slug === slug))
                return notify("Ye card pehle se maujood hai.");
              const card = { ...cardForm, slug };
              update({
                cards: cardForm.slug
                  ? data.cards.map((c) => (c.slug === slug ? card : c))
                  : [...data.cards, card],
              });
              setCardForm(null); notify("Card draft mein save ho gaya.");
            }}>
            <div><label className={labelCls}>Bank</label>
              <select className={inputCls} value={cardForm.bankSlug}
                onChange={(e) => setCardForm({ ...cardForm, bankSlug: e.target.value })}>
                {data.banks.map((b) => <option key={b.slug} value={b.slug}>{b.name}</option>)}
              </select></div>
            <div><label className={labelCls}>Card ka naam</label>
              <input className={inputCls} required value={cardForm.name}
                onChange={(e) => setCardForm({ ...cardForm, name: e.target.value })} /></div>
            <div><label className={labelCls}>Qisam</label>
              <select className={inputCls} value={cardForm.type}
                onChange={(e) => setCardForm({ ...cardForm, type: e.target.value as BankCard["type"] })}>
                <option>Debit</option><option>Credit</option>
              </select></div>
            <div className="flex gap-2 sm:col-span-3">
              <button className={btnGreen} type="submit">Save karein</button>
              <button className={btnGhost} type="button" onClick={() => setCardForm(null)}>Cancel</button>
            </div>
          </form>
        )}
        <div className="mt-4 overflow-x-auto rounded-2xl border border-sage bg-paper">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="bg-mint text-xs uppercase tracking-wide">
              <tr><th className="px-4 py-3">Card</th><th className="px-4 py-3">Bank</th>
                <th className="px-4 py-3">Qisam</th><th className="px-4 py-3">Deals</th>
                <th className="px-4 py-3">Amal</th></tr>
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
    orders: "Orders", alerts: "Deal alerts", reports: "Ghalti reports",
  };

  function switchKind(k: InboxKind) { setKind(k); setItems(loadInbox(k)); }
  function mark(id: string, value: string) {
    const next = { ...status, [id]: value };
    localStorage.setItem(STATUS_KEY, JSON.stringify(next));
    setStatus(next);
  }
  function exportCsv() {
    if (!items.length) return notify("Export ke liye kuch nahi hai.");
    const keys = [...new Set(items.flatMap((i) => Object.keys(i)))];
    const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const csv = [keys.join(","), ...items.map((i) =>
      keys.map((k) => esc(typeof i[k] === "object" ? JSON.stringify(i[k]) : i[k])).join(",")
    )].join("\n");
    download(new Blob([csv], { type: "text/csv" }), `bachatcard-${kind}.csv`);
    notify("CSV download ho gayi.");
  }

  return (
    <div className="space-y-5">
      <p className="rounded-xl bg-mint px-4 py-3 text-sm text-ink/80">
        Static hosting par orders/alerts/reports sirf isi browser mein save hotay hain
        (demo data). Paid hosting par ye server se aayein ge.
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

      {items.length === 0 ? (
        <p className="rounded-2xl border border-sage bg-paper p-6 text-sm text-ink/70">
          Abhi koi {labels[kind].toLowerCase()} nahi aayi (isi browser mein).
        </p>
      ) : (
        <div className="space-y-3">
          {[...items].reverse().map((item, i) => {
            const id = `${kind}-${item.savedAt ?? i}`;
            const done = status[id] === "done";
            return (
              <article key={id} className={`rounded-2xl border bg-paper p-4 ${done ? "border-sage opacity-60" : "border-gold"}`}>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <p className="text-xs font-bold uppercase tracking-wide text-ink/55">
                    {item.savedAt ? new Date(String(item.savedAt)).toLocaleString("en-GB") : "Tareekh nahi"}
                    {" · "}{done ? "Ho gaya" : "Naya"}
                  </p>
                  <button className={btnGhost} onClick={() => mark(id, done ? "new" : "done")}>
                    {done ? "Wapas naya karein" : "Ho gaya mark karein"}
                  </button>
                </div>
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
      const parsed = JSON.parse(await file.text()) as Partial<Draft>;
      if (!Array.isArray(parsed.offers) || !Array.isArray(parsed.merchants) ||
          !Array.isArray(parsed.banks) || !Array.isArray(parsed.cards))
        throw new Error("bad");
      onImport({
        offers: parsed.offers, merchants: parsed.merchants,
        banks: parsed.banks, cards: parsed.cards,
      });
      setErr("");
    } catch {
      setErr("Ye file sahi export JSON nahi lagti — offers/merchants/banks/cards honay chahiyein.");
    }
  }

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-sage bg-paper p-6">
        <h2 className="font-display text-2xl font-bold">Publish kaise hoga?</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed">
          <li>Yahan tabdeeliyan <b>draft</b> mein save hoti hain — live website abhi nahi badalti.</li>
          <li>Neeche se <b>export JSON</b> download karein.</li>
          <li>Wo file Muse ko bhej dein — Muse data merge kar ke GitHub par push karega,
            phir website khud update ho jayegi.</li>
          <li>Paid hosting par yehi kaam aik click mein live hoga.</li>
        </ol>
        <p className="mt-4 text-sm">
          Draft tabdeeliyan: <b>{changes}</b> · Deals: <b>{data.offers.length}</b> · Jaghein:{" "}
          <b>{data.merchants.length}</b> · Banks: <b>{data.banks.length}</b> · Cards:{" "}
          <b>{data.cards.length}</b>
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <button className={btnGold} onClick={exportJson}>Publish ke liye export karein (JSON)</button>
          {hasDraft && (
            <button className={btnGhost}
              onClick={() => window.confirm("Saari draft tabdeeliyan khatam kar dein?") && onDiscard()}>
              Draft discard karein
            </button>
          )}
        </div>
      </section>

      <section className="rounded-2xl border border-sage bg-paper p-6">
        <h2 className="font-display text-2xl font-bold">JSON import (restore)</h2>
        <p className="mt-2 text-sm text-ink/70">
          Pehle export ki gayi file yahan select karein — draft usi se badal jayega.
        </p>
        <input type="file" accept="application/json" className="mt-4 text-sm" aria-label="JSON file select karein"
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
        if ((await sha256(current)) !== localStorage.getItem(PW_KEY))
          return setErr("Maujooda password ghalat hai.");
        if (next.length < 6) return setErr("Naya password kam az kam 6 haroof ka rakhein.");
        localStorage.setItem(PW_KEY, await sha256(next));
        setCurrent(""); setNext(""); setErr("");
        notify("Password badal gaya.");
      }}
    >
      <h2 className="font-display text-2xl font-bold">Password badlein</h2>
      <div>
        <label className={labelCls}>Maujooda password</label>
        <input type="password" className={inputCls} value={current} required
          onChange={(e) => setCurrent(e.target.value)} autoComplete="current-password" />
      </div>
      <div>
        <label className={labelCls}>Naya password</label>
        <input type="password" className={inputCls} value={next} required
          onChange={(e) => setNext(e.target.value)} autoComplete="new-password" />
      </div>
      {err && <p className="text-sm font-semibold text-clay" role="alert">{err}</p>}
      <button className={btnGreen} type="submit">Password badal dein</button>
    </form>
  );
}
