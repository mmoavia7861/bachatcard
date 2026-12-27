"use client";

/**
 * Har visit par nayi-deal check — sirf tab jab user ne browser
 * alerts on kiye hon aur permission di ho. Deals ka data (bara
 * module) sirf usi surat mein load hota hai, taake baaki visitors
 * ke liye site halki rahe.
 *
 * Nayi deals milen to: asal browser notification (service worker se)
 * + site ke andar choti list, click par merchant page.
 */

import { useEffect, useState } from "react";
import { BellRing, X } from "lucide-react";
import {
  BASE,
  findNewDeals,
  loadPrefs,
  notificationsSupported,
  registerServiceWorker,
  savePrefs,
  showBrowserNotification,
  type AlertDeal,
} from "@/lib/browser-alerts";

export default function BrowserAlertsWatcher() {
  const [newDeals, setNewDeals] = useState<AlertDeal[]>([]);

  useEffect(() => {
    // Service worker har visitor ke liye register — halka hai, aur
    // alerts on karte hi notification ke liye tayyar milta hai.
    void registerServiceWorker();

    const prefs = loadPrefs();
    if (!prefs.enabled || !notificationsSupported() || Notification.permission !== "granted") {
      return;
    }
    // Admin par toast na dikhao.
    if (window.location.pathname.includes("/admin")) return;

    let cancelled = false;
    (async () => {
      try {
        const { allOffers, cards } = await import("@/lib/data");
        if (cancelled) return;
        let myCards: string[] = [];
        try {
          const raw = window.localStorage.getItem("bachatcard:my-cards");
          const parsed: unknown = raw ? JSON.parse(raw) : [];
          if (Array.isArray(parsed)) {
            myCards = parsed.filter((x): x is string => typeof x === "string");
          }
        } catch {
          myCards = [];
        }
        const myBankSlugs = [
          ...new Set(
            cards.filter((c) => myCards.includes(c.slug)).map((c) => c.bankSlug)
          ),
        ];
        const fresh = findNewDeals(allOffers(), prefs, myCards, myBankSlugs);
        const now = new Date().toISOString();
        if (fresh.length === 0) {
          savePrefs({ ...prefs, lastVisit: now });
          return;
        }
        // Dikha di gayi deals seen mein daal do — dobara tang na karein.
        savePrefs({
          ...prefs,
          seenKeys: [...prefs.seenKeys, ...fresh.map((d) => d.key)],
          lastVisit: now,
        });
        if (cancelled) return;
        setNewDeals(fresh.slice(0, 5));
        const top = fresh[0];
        const title =
          fresh.length === 1
            ? `Nayi deal: ${top.merchantName} par ${top.discount}% OFF`
            : `${fresh.length} nayi deals aap ke liye`;
        const body =
          fresh.length === 1
            ? `${top.bankShort} ${top.cardName} par — deal dekhne ke liye click karein.`
            : fresh
                .slice(0, 3)
                .map((d) => `${d.merchantName} ${d.discount}% OFF`)
                .join(" • ");
        await showBrowserNotification(
          title,
          body,
          `${window.location.origin}${BASE}/merchants/${top.merchantSlug}/`
        );
      } catch {
        /* data load na ho to khamoshi — site ka kaam na ruke */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (newDeals.length === 0) return null;

  return (
    <div
      role="status"
      className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-md rounded-3xl border border-gold/60 bg-pine p-4 text-cream shadow-2xl sm:inset-x-auto sm:right-5 sm:mx-0 sm:w-[380px]"
    >
      <div className="flex items-start justify-between gap-3">
        <p className="flex items-center gap-2 font-display text-lg font-black">
          <BellRing size={18} className="text-gold" aria-hidden="true" />
          Pichli visit ke baad nayi deals
        </p>
        <button
          type="button"
          aria-label="Band karein"
          onClick={() => setNewDeals([])}
          className="rounded-full p-1 text-cream/70 transition hover:bg-white/10 hover:text-cream"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>
      <ul className="mt-3 space-y-2">
        {newDeals.map((d) => (
          <li key={d.key}>
            <a
              href={`${BASE}/merchants/${d.merchantSlug}/`}
              className="flex items-center justify-between gap-3 rounded-2xl bg-white/10 px-3.5 py-2.5 transition hover:bg-white/15"
            >
              <span className="min-w-0">
                <span className="block truncate text-sm font-bold">{d.merchantName}</span>
                <span className="block truncate text-xs text-cream/65">
                  {d.bankShort} • {d.cardName}
                </span>
              </span>
              <span className="shrink-0 rounded-full bg-gold px-2.5 py-1 text-xs font-black text-[#3a2a00]">
                {d.discount}% OFF
              </span>
            </a>
          </li>
        ))}
      </ul>
      <a
        href={`${BASE}/deals/`}
        className="mt-3 block text-center text-sm font-bold text-gold underline-offset-4 hover:underline"
      >
        Saari deals dekhein
      </a>
    </div>
  );
}
