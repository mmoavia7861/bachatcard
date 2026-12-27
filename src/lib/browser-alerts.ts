/**
 * Browser notification alerts — signup ke baghair.
 *
 * Sachai jo code mein bhi waisi hi hai jaisi copy mein:
 * site static hai, koi push server nahi. Is liye notification tab
 * milti hai jab user site kholta hai aur pichli visit ke baad us ke
 * cards/categories ki nayi deal aa chuki hoti hai. Site band honay
 * par bhejna domain + server stage par hoga.
 *
 * "Nayi deal" ki pehchan: har deal ki composite key
 * (merchant|bank|card|discount) localStorage mein seen list mein
 * rakhi jati hai. Jo key pehle nahi thi, wohi nayi deal hai —
 * koi date invent nahi hoti, lastChecked sirf dikhane ke liye hai.
 */

export const ALERTS_KEY = "bachatcard:browser-alerts";
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export type BrowserAlertPrefs = {
  enabled: boolean;
  /** category slugs; khaali = sab categories */
  categories: string[];
  /** Mere Cards se match karein (default true) */
  useMyCards: boolean;
  /** pehle dekhi hui deal keys */
  seenKeys: string[];
  /** aakhri check ki ISO date-time */
  lastVisit: string | null;
};

export const DEFAULT_PREFS: BrowserAlertPrefs = {
  enabled: false,
  categories: [],
  useMyCards: true,
  seenKeys: [],
  lastVisit: null,
};

export type AlertDeal = {
  key: string;
  merchantSlug: string;
  merchantName: string;
  bankShort: string;
  cardName: string;
  discount: number;
  categorySlug: string;
  lastChecked: string;
};

type OfferLike = {
  merchantSlug: string;
  bankSlug: string;
  cardSlug: string;
  discount: number;
  lastChecked: string;
  merchant: { name: string; categorySlug: string };
  bank: { short: string };
  card: { name: string };
};

export function dealKey(o: {
  merchantSlug: string;
  bankSlug: string;
  cardSlug: string;
  discount: number;
}): string {
  return `${o.merchantSlug}|${o.bankSlug}|${o.cardSlug}|${o.discount}`;
}

/**
 * Deal user ki pasand se match karti hai?
 * - Categories khaali hon to sab.
 * - useMyCards on ho aur user ke cards hon to: exact card match,
 *   ya usi bank ki "Select Cards" deal (exact card bank se confirm
 *   wali) bhi match — warna user apne bank ki deals miss kar dega.
 * - Cards select hi na hon to sirf categories par match.
 */
export function matchesPrefs(
  o: OfferLike,
  prefs: Pick<BrowserAlertPrefs, "categories" | "useMyCards">,
  myCards: string[],
  myBankSlugs: string[]
): boolean {
  if (prefs.categories.length > 0 && !prefs.categories.includes(o.merchant.categorySlug)) {
    return false;
  }
  if (prefs.useMyCards && myCards.length > 0) {
    if (myCards.includes(o.cardSlug)) return true;
    if (o.cardSlug.endsWith("select-cards") && myBankSlugs.includes(o.bankSlug)) return true;
    return false;
  }
  return true;
}

export function toAlertDeal(o: OfferLike): AlertDeal {
  return {
    key: dealKey(o),
    merchantSlug: o.merchantSlug,
    merchantName: o.merchant.name,
    bankShort: o.bank.short,
    cardName: o.card.name,
    discount: o.discount,
    categorySlug: o.merchant.categorySlug,
    lastChecked: o.lastChecked,
  };
}

/** Matching deals mein se jo seen list mein nahi — wohi nayi hain. */
export function findNewDeals(
  offers: OfferLike[],
  prefs: BrowserAlertPrefs,
  myCards: string[],
  myBankSlugs: string[]
): AlertDeal[] {
  const seen = new Set(prefs.seenKeys);
  return offers
    .filter((o) => matchesPrefs(o, prefs, myCards, myBankSlugs))
    .filter((o) => !seen.has(dealKey(o)))
    .map(toAlertDeal)
    .sort((a, b) => b.discount - a.discount);
}

/** Abhi ki tamam matching deal keys — alerts on karte waqt snapshot. */
export function snapshotKeys(
  offers: OfferLike[],
  prefs: Pick<BrowserAlertPrefs, "categories" | "useMyCards">,
  myCards: string[],
  myBankSlugs: string[]
): string[] {
  return offers
    .filter((o) => matchesPrefs(o, prefs, myCards, myBankSlugs))
    .map(dealKey);
}

const MAX_SEEN = 8000;

export function loadPrefs(): BrowserAlertPrefs {
  try {
    const raw = window.localStorage.getItem(ALERTS_KEY);
    if (!raw) return { ...DEFAULT_PREFS };
    const parsed = JSON.parse(raw) as Partial<BrowserAlertPrefs>;
    return {
      enabled: parsed.enabled === true,
      categories: Array.isArray(parsed.categories)
        ? parsed.categories.filter((x): x is string => typeof x === "string")
        : [],
      useMyCards: parsed.useMyCards !== false,
      seenKeys: Array.isArray(parsed.seenKeys)
        ? parsed.seenKeys.filter((x): x is string => typeof x === "string")
        : [],
      lastVisit: typeof parsed.lastVisit === "string" ? parsed.lastVisit : null,
    };
  } catch {
    return { ...DEFAULT_PREFS };
  }
}

export function savePrefs(prefs: BrowserAlertPrefs): void {
  try {
    window.localStorage.setItem(
      ALERTS_KEY,
      JSON.stringify({ ...prefs, seenKeys: prefs.seenKeys.slice(-MAX_SEEN) })
    );
  } catch {
    /* storage band ho to alerts is browser mein save nahi honge */
  }
}

export function notificationsSupported(): boolean {
  return (
    typeof window !== "undefined" &&
    "Notification" in window &&
    "serviceWorker" in navigator &&
    window.isSecureContext
  );
}

let swRegistration: Promise<ServiceWorkerRegistration | null> | null = null;

/** Service worker register — basePath ke saath sahi scope. */
export function registerServiceWorker(): Promise<ServiceWorkerRegistration | null> {
  if (typeof window === "undefined" || !("serviceWorker" in navigator)) {
    return Promise.resolve(null);
  }
  if (!swRegistration) {
    swRegistration = navigator.serviceWorker
      .register(`${BASE}/sw.js`, { scope: `${BASE}/` })
      .catch(() => null);
  }
  return swRegistration;
}

/** Asal browser notification service worker ke zariye. */
export async function showBrowserNotification(
  title: string,
  body: string,
  url: string
): Promise<boolean> {
  if (!notificationsSupported() || Notification.permission !== "granted") return false;
  const reg = await registerServiceWorker();
  const options: NotificationOptions = {
    body,
    icon: `${BASE}/icon.svg`,
    badge: `${BASE}/icon.svg`,
    tag: "bachatcard-nayi-deals",
    data: { url },
  };
  try {
    if (reg) {
      await reg.showNotification(title, options);
    } else {
      new Notification(title, options);
    }
    return true;
  } catch {
    return false;
  }
}
