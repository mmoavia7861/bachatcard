/**
 * Bill Calculator ki asal logic — pure functions, test ke qabil.
 *
 * Usool (sachhai):
 * - Bachat = bill × discount%, lekin cap ho to cap se zyada kabhi nahi.
 * - Cap maloom na ho (null) to bachat "andaza" hai, pakka dawa nahi.
 * - Expired deal result mein nahi aati.
 * - Din match na ho to deal chhupayi nahi jati — saaf note lagta hai
 *   ke aaj nahi chalegi, falan din chalegi. Ranking mein aaj chalne
 *   wali deals pehle, phir jin ke din maloom nahi, phir baaki dinon wali.
 */

export type CalcOffer = {
  id: string;
  merchantSlug: string;
  merchantName: string;
  categorySlug: string;
  bankSlug: string;
  bankName: string;
  cardSlug: string;
  cardName: string;
  discount: number; // percent
  cap: number | null; // Rs, null = bank ne cap nahi diya
  days: string;
  expiry: string | null; // ISO date
};

export type DayStatus =
  | { kind: "today" } // aaj chalegi (har roz ya aaj ka din shamil)
  | { kind: "unknown" } // bank ne din nahi diye — confirm karein
  | { kind: "not-today"; validDays: string[] }; // aaj nahi, in dinon mein chalegi

export type CalcResult = {
  offer: CalcOffer;
  /** asal bachat Rs mein (cap ke baad) */
  saving: number;
  /** bill − bachat */
  payable: number;
  /** cap maloom nahi to bachat andaza hai */
  isEstimate: boolean;
  /** cap ki wajah se bachat ruki hai */
  capHit: boolean;
  dayStatus: DayStatus;
  /** user ke apne card par hai */
  mine: boolean;
};

const DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;

const DAY_URDU: Record<string, string> = {
  Sunday: "Itwaar",
  Monday: "Peer",
  Tuesday: "Mangal",
  Wednesday: "Budh",
  Thursday: "Jumerat",
  Friday: "Jumma",
  Saturday: "Hafta",
};

export const dayUrdu = (english: string) => DAY_URDU[english] ?? english;

/**
 * Deal ke "days" text ko parh kar valid din nikalein.
 * Misalein: "Everyday", "Sunday", "Saturday & Sunday",
 * "Monday to Friday", "Every Monday to Thursday", "Weekend",
 * "Bank se confirm karein" (maloom nahi).
 * Return: null = din maloom nahi; warna dinon ke naam (Sunday=0 tartib).
 */
export function parseValidDays(daysText: string): string[] | null {
  const text = daysText.trim().toLowerCase();
  if (!text || text.includes("confirm")) return null;
  if (
    text.includes("everyday") ||
    text.includes("every day") ||
    text.includes("all week") ||
    text.includes("daily") ||
    text.includes("rozana") ||
    text.includes("har roz")
  ) {
    return [...DAY_NAMES];
  }
  if (text.includes("weekend")) return ["Saturday", "Sunday"];

  // Range: "monday to friday" / "every monday to thursday"
  const range = text.match(
    /(sunday|monday|tuesday|wednesday|thursday|friday|saturday)\s*(?:to|-|–)\s*(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/
  );
  if (range) {
    const start = DAY_NAMES.findIndex((d) => d.toLowerCase() === range[1]);
    const end = DAY_NAMES.findIndex((d) => d.toLowerCase() === range[2]);
    const out: string[] = [];
    let i = start;
    for (let n = 0; n < 7; n++) {
      out.push(DAY_NAMES[i]);
      if (i === end) break;
      i = (i + 1) % 7;
    }
    return out;
  }

  const found = DAY_NAMES.filter((d) => text.includes(d.toLowerCase()));
  return found.length > 0 ? [...found] : null;
}

export function dayStatusFor(daysText: string, today: Date): DayStatus {
  const valid = parseValidDays(daysText);
  if (valid === null) return { kind: "unknown" };
  const todayName = DAY_NAMES[today.getDay()];
  return valid.includes(todayName)
    ? { kind: "today" }
    : { kind: "not-today", validDays: valid };
}

/** Bachat ki raqam: percent lagayein, cap ho to us se zyada nahi. */
export function savingFor(
  offer: Pick<CalcOffer, "discount" | "cap">,
  bill: number
): { saving: number; capHit: boolean } {
  const raw = Math.round((bill * offer.discount) / 100);
  if (offer.cap !== null && raw > offer.cap) {
    return { saving: offer.cap, capHit: true };
  }
  return { saving: raw, capHit: false };
}

const dayTier = (s: DayStatus) =>
  s.kind === "today" ? 0 : s.kind === "unknown" ? 1 : 2;

/**
 * Deals ko asal rupee bachat ki tartib mein rakhein.
 * - Expired deals bahar.
 * - Aaj chalne wali pehle, phir din-maloom-nahi, phir baaki dinon wali;
 *   har group ke andar zyada bachat pehle.
 * - Barabari par: cap maloom wali (pakki) pehle, phir zyada percent.
 */
export function rankOffers(
  offers: CalcOffer[],
  bill: number,
  today: Date,
  myCards: string[] = [],
  myBankSlugs: string[] = []
): CalcResult[] {
  const todayIso = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(
    today.getDate()
  ).padStart(2, "0")}`;

  return offers
    .filter((o) => !o.expiry || o.expiry >= todayIso)
    .map((offer) => {
      const { saving, capHit } = savingFor(offer, bill);
      const mine =
        myCards.includes(offer.cardSlug) ||
        // "Select Cards" = bank ke muntakhib cards; user ka card usi bank
        // ka ho to deal us par lag sakti hai — chhupana ghalat hoga.
        (offer.cardName === "Select Cards" && myBankSlugs.includes(offer.bankSlug));
      return {
        offer,
        saving,
        payable: Math.max(bill - saving, 0),
        isEstimate: offer.cap === null,
        capHit,
        dayStatus: dayStatusFor(offer.days, today),
        mine,
      } satisfies CalcResult;
    })
    .sort(
      (a, b) =>
        dayTier(a.dayStatus) - dayTier(b.dayStatus) ||
        b.saving - a.saving ||
        Number(a.isEstimate) - Number(b.isEstimate) ||
        b.offer.discount - a.offer.discount
    );
}
