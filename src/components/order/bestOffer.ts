/**
 * Ordering ke liye discount chunne ki mushtarka logic.
 *
 * Offers server se halki shakal (OrderOffer) mein aati hain taake
 * poora data.ts client bundle mein na jaye.
 */

import { useSyncExternalStore } from "react";

/**
 * Aaj ki tareekh (ISO) — sirf browser mein, prerender par null.
 * (Next Cache Components mein client component ke andar new Date()
 * prerender par error deta hai, is liye discount hydration ke baad
 * hi lagta hai — expired offer ka ghalat flash nahi hota.)
 */
let cachedToday: string | null = null;
export function useTodayIso(): string | null {
  return useSyncExternalStore(
    () => () => {},
    () => {
      if (!cachedToday) cachedToday = new Date().toISOString().slice(0, 10);
      return cachedToday;
    },
    () => null
  );
}

export type OrderOffer = {
  id: string;
  cardSlug: string;
  discount: number; // percent
  cap: number | null; // zyada se zyada bachat per bill (Rs.), null = cap nahi diya gaya
  days: string;
  expiry: string | null; // ISO date, null = bank ne date nahi di
  bankName: string;
  cardName: string;
};

export const fmtRs = (n: number) => `Rs. ${n.toLocaleString("en-US")}`;

export function fmtDate(iso: string): string {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${months[m - 1]} ${y}`;
}

/** Discount ki raqam: percent lagayein, cap ho to us se zyada nahi. */
export function discountAmountFor(subtotal: number, offer: OrderOffer): number {
  return Math.min(Math.round((subtotal * offer.discount) / 100), offer.cap ?? Infinity);
}

/**
 * Do offers mein se behtar: asal bachat (cap ke baad) zyada ho to woh,
 * barabar ho to zyada percent, phir zyada cap.
 */
function better(a: OrderOffer, b: OrderOffer, subtotal: number): OrderOffer {
  const da = discountAmountFor(subtotal, a);
  const db = discountAmountFor(subtotal, b);
  if (da !== db) return da > db ? a : b;
  if (a.discount !== b.discount) return a.discount > b.discount ? a : b;
  return (a.cap ?? Infinity) >= (b.cap ?? Infinity) ? a : b;
}

export type PickedOffer = {
  offer: OrderOffer;
  /** true = ye offer user ke apne selected card par hai */
  mine: boolean;
  /** sab se best overall offer (agar mine se mukhtalif ho to note ke liye) */
  bestOverall: OrderOffer;
};

/**
 * Best applicable offer chunein:
 * 1) Agar user ke selected cards (myCards) par is jagah offer hai to
 *    un mein se sab se zyada bachat wala — "Aap ke card par".
 * 2) Warna sab offers mein se sab se best — "ye card ho to".
 * Expired offers (expiry guzar chuki) shamil nahi hote.
 */
export function pickBestOffer(
  offers: OrderOffer[],
  myCards: string[],
  subtotal = 0,
  todayIso: string | null = null
): PickedOffer | null {
  // todayIso null = abhi mount nahi huwa; expiry check ke baghair
  // discount nahi lagate taake expired offer flash na ho.
  if (!todayIso) return null;
  const live = offers.filter((o) => !o.expiry || o.expiry >= todayIso);
  if (live.length === 0) return null;

  const bestOverall = live.reduce((acc, o) => better(acc, o, subtotal));
  const mine = live.filter((o) => myCards.includes(o.cardSlug));
  if (mine.length > 0) {
    return {
      offer: mine.reduce((acc, o) => better(acc, o, subtotal)),
      mine: true,
      bestOverall,
    };
  }
  return { offer: bestOverall, mine: false, bestOverall };
}
