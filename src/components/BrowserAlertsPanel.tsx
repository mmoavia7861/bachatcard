"use client";

/**
 * Browser notification alerts on/off panel — /alerts page aur
 * homepage alerts section dono par.
 *
 * Signup nahi: user sirf browser ka "Allow" dabata hai. Copy sachhi
 * hai — notification site khulne par milti hai, site band honay par
 * bhejna server (domain stage) ke baad hoga.
 */

import { useMemo, useState, useSyncExternalStore } from "react";
import { BellOff, BellRing, CheckCircle2, Info } from "lucide-react";
import { categories } from "@/lib/data";
import { usePrefs } from "@/lib/prefs";
import {
  BASE,
  loadPrefs,
  notificationsSupported,
  registerServiceWorker,
  savePrefs,
  showBrowserNotification,
  snapshotKeys,
  type BrowserAlertPrefs,
} from "@/lib/browser-alerts";

type UiState =
  | "loading"
  | "unsupported"
  | "denied"
  | "off"
  | "on"
  | "working";

export default function BrowserAlertsPanel({ dark = false }: { dark?: boolean }) {
  const { myCards, ready } = usePrefs();
  // Hydration ke baad hi browser ki asal haalat parho (localStorage/permission).
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const storedPrefs = useMemo(() => (mounted ? loadPrefs() : null), [mounted]);
  const [prefsOverride, setPrefsOverride] = useState<BrowserAlertPrefs | null>(null);
  const prefs = prefsOverride ?? storedPrefs;
  const [permission, setPermission] = useState<NotificationPermission | null>(null);
  const [working, setWorking] = useState(false);
  const currentPermission =
    permission ?? (mounted && notificationsSupported() ? Notification.permission : null);
  const state: UiState = !mounted || !prefs
    ? "loading"
    : !notificationsSupported()
      ? "unsupported"
      : currentPermission === "denied"
        ? "denied"
        : working
          ? "working"
          : prefs.enabled && currentPermission === "granted"
            ? "on"
            : "off";

  const persist = (next: BrowserAlertPrefs) => {
    setPrefsOverride(next);
    savePrefs(next);
  };

  const enable = async () => {
    if (!prefs) return;
    setWorking(true);
    try {
      const result = await Notification.requestPermission();
      setPermission(result);
      if (result !== "granted") {
        // Izzat se: dobara nahi poochhen ge, browser khud bhi rok deta hai.
        setWorking(false);
        return;
      }
      await registerServiceWorker();
      // Abhi ki matching deals snapshot — sirf is ke baad aane wali
      // deals ki khabar milegi, purani deals ka flood nahi.
      const { allOffers, cards } = await import("@/lib/data");
      const myBankSlugs = [
        ...new Set(cards.filter((c) => myCards.includes(c.slug)).map((c) => c.bankSlug)),
      ];
      const next: BrowserAlertPrefs = {
        ...prefs,
        enabled: true,
        seenKeys: snapshotKeys(allOffers(), prefs, myCards, myBankSlugs),
        lastVisit: new Date().toISOString(),
      };
      persist(next);
      setWorking(false);
      await showBrowserNotification(
        "BachatCard alerts on ho gaye",
        "Jab aap ke cards/categories ki nayi deal aayegi, site khulte hi khabar milegi.",
        `${window.location.origin}${BASE}/alerts/`
      );
    } catch {
      setWorking(false);
    }
  };

  const disable = () => {
    if (!prefs) return;
    persist({ ...prefs, enabled: false });
  };

  const toggleCategory = (slug: string) => {
    if (!prefs) return;
    const categoriesNext = prefs.categories.includes(slug)
      ? prefs.categories.filter((s) => s !== slug)
      : [...prefs.categories, slug];
    persist({ ...prefs, categories: categoriesNext });
  };

  const textMain = dark ? "text-cream" : "text-ink";
  const textSub = dark ? "text-cream/70" : "text-ink/70";
  const chip = (active: boolean) =>
    active
      ? "rounded-full bg-gold px-3.5 py-1.5 text-[13px] font-black text-[#3a2a00] transition"
      : dark
        ? "rounded-full border border-white/25 px-3.5 py-1.5 text-[13px] font-semibold text-cream/80 transition hover:border-gold hover:text-gold"
        : "rounded-full border border-sage px-3.5 py-1.5 text-[13px] font-semibold text-ink/70 transition hover:border-emerald hover:text-emerald";

  return (
    <div>
      <p className={`flex items-center gap-2 font-display text-xl font-black ${textMain}`}>
        <BellRing size={20} className={dark ? "text-gold" : "text-emerald"} aria-hidden="true" />
        Browser notifications — bina signup
      </p>
      <p className={`mt-2 leading-relaxed ${textSub}`}>
        Sirf <strong className={textMain}>Allow</strong> dabayein — koi account, koi number
        nahi. Jab aap ke cards ya categories ki nayi deal aayegi, notification milegi.
      </p>
      <p
        className={`mt-3 flex gap-2 rounded-2xl px-4 py-3 text-sm leading-relaxed ${
          dark ? "bg-white/10 text-cream/75" : "bg-mint text-ink/75"
        }`}
      >
        <Info size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
        <span>
          <strong>Sachi baat:</strong> abhi notification tab milegi jab aap site kholein ge —
          pichli visit ke baad aayi nayi deals ki khabar foran mil jayegi. Site band honay par
          bhejna server ke baad hoga (domain stage par). iPhone par ye feature sirf tab kaam
          karta hai jab site Home Screen par add ho.
        </span>
      </p>

      {state === "loading" && (
        <p className={`mt-4 text-sm font-semibold ${textSub}`}>Check ho raha hai…</p>
      )}

      {state === "unsupported" && (
        <p className={`mt-4 rounded-2xl px-4 py-3 text-sm font-semibold ${dark ? "bg-white/10 text-cream/80" : "bg-clay/10 text-clay"}`} role="status">
          Is browser mein notifications support nahi hai. Chrome ya Edge mein site kholein,
          ya neeche email/WhatsApp wala tareeqa istemal karein.
        </p>
      )}

      {state === "denied" && (
        <p className={`mt-4 rounded-2xl px-4 py-3 text-sm leading-relaxed ${dark ? "bg-white/10 text-cream/80" : "bg-clay/10 text-ink/80"}`} role="status">
          Browser ne notifications rok di hain — koi baat nahi, hum dobara nahi poochhen ge.
          Agar kabhi on karna ho to browser ki site settings mein ja kar BachatCard ke liye
          Notifications ko Allow kar dein, phir yahan wapas aayein.
        </p>
      )}

      {(state === "off" || state === "working") && prefs && (
        <>
          <div className="mt-5">
            <span className={`mb-1.5 block text-[12px] font-black uppercase tracking-wide ${dark ? "text-cream/60" : "text-ink/70"}`}>
              Kin cheezon ki khabar? (khaali = sab)
            </span>
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <button
                  key={c.slug}
                  type="button"
                  aria-pressed={prefs.categories.includes(c.slug)}
                  onClick={() => toggleCategory(c.slug)}
                  className={chip(prefs.categories.includes(c.slug))}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>
          <label className={`mt-4 flex cursor-pointer items-center gap-2.5 text-sm font-semibold ${textMain}`}>
            <input
              type="checkbox"
              checked={prefs.useMyCards}
              onChange={(e) => persist({ ...prefs, useMyCards: e.target.checked })}
              className="h-4 w-4 accent-emerald"
            />
            Sirf mere cards ki deals
            {ready && myCards.length > 0
              ? ` (${myCards.length} card select hain)`
              : " (abhi koi card select nahi — Mere Cards se chunein)"}
          </label>
          <button
            type="button"
            onClick={enable}
            disabled={state === "working"}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-8 py-4 font-black text-[#3a2a00] shadow-lg shadow-gold/30 transition hover:bg-[#ffc61a] disabled:opacity-60 sm:w-auto"
          >
            <BellRing size={18} aria-hidden="true" />
            {state === "working" ? "Allow dabayein…" : "Browser notifications on karein"}
          </button>
        </>
      )}

      {state === "on" && prefs && (
        <div className="mt-4">
          <p
            role="status"
            className={`flex items-center gap-2 rounded-2xl px-4 py-3 font-bold ${dark ? "bg-white/10 text-gold" : "bg-mint text-emerald"}`}
          >
            <CheckCircle2 size={18} aria-hidden="true" />
            Notifications on hain is browser mein.
          </p>
          <div className="mt-4">
            <span className={`mb-1.5 block text-[12px] font-black uppercase tracking-wide ${dark ? "text-cream/60" : "text-ink/70"}`}>
              Kin cheezon ki khabar? (khaali = sab)
            </span>
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <button
                  key={c.slug}
                  type="button"
                  aria-pressed={prefs.categories.includes(c.slug)}
                  onClick={() => toggleCategory(c.slug)}
                  className={chip(prefs.categories.includes(c.slug))}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>
          <label className={`mt-4 flex cursor-pointer items-center gap-2.5 text-sm font-semibold ${textMain}`}>
            <input
              type="checkbox"
              checked={prefs.useMyCards}
              onChange={(e) => persist({ ...prefs, useMyCards: e.target.checked })}
              className="h-4 w-4 accent-emerald"
            />
            Sirf mere cards ki deals
            {ready && myCards.length > 0 ? ` (${myCards.length} card select hain)` : ""}
          </label>
          <button
            type="button"
            onClick={disable}
            className={`mt-5 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-black transition ${
              dark
                ? "border border-white/30 text-cream hover:border-gold hover:text-gold"
                : "border border-sage text-ink hover:border-clay hover:text-clay"
            }`}
          >
            <BellOff size={17} aria-hidden="true" />
            Notifications band karein
          </button>
        </div>
      )}
    </div>
  );
}
