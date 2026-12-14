"use client";

import Link from "next/link";
import { CreditCard, Sparkles } from "lucide-react";
import { usePrefs } from "@/lib/prefs";
import { fmtRs, pickBestOffer, useTodayIso, type OrderOffer } from "./bestOffer";

/**
 * Merchant page par: agar user ne apne cards select kiye hue hain aur
 * un par is jagah offer hai, to sab se zyada bachat wala card dikhayein.
 * Cards select na hon to kuch nahi dikhta (page waisa hi rehta hai).
 */
export default function MyBestCardBanner({
  merchantName,
  offers,
}: {
  merchantName: string;
  offers: OrderOffer[];
}) {
  const { ready, myCards } = usePrefs();
  const todayIso = useTodayIso();
  if (!ready || myCards.length === 0 || !todayIso) return null;

  const picked = pickBestOffer(offers, myCards, 0, todayIso);
  if (!picked || !picked.mine) {
    return (
      <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-3xl border border-sage bg-paper px-6 py-5">
        <CreditCard size={20} className="shrink-0 text-emerald" aria-hidden="true" />
        <p className="min-w-0 flex-1 text-[15px] font-semibold text-ink/70">
          Aap ke selected cards par {merchantName} ki koi offer nahi mili — neeche saari offers
          dekhein, ya apne cards update karein.
        </p>
        <Link href="/mere-cards" className="shrink-0 font-bold text-emerald transition hover:underline">
          Mere Cards →
        </Link>
      </div>
    );
  }

  const { offer } = picked;
  return (
    <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3 rounded-3xl border-2 border-gold bg-mint/70 px-6 py-5">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold text-[#3a2a00]">
        <Sparkles size={20} aria-hidden="true" />
      </span>
      <p className="min-w-0 flex-1 text-[15px] leading-relaxed text-ink/75">
        <span className="block font-display text-xl font-black text-ink">
          Aap ke card par sab se zyada: {offer.discount}% off — {offer.bankName} {offer.cardName}
        </span>
        {offer.cap
          ? `Cap ${fmtRs(offer.cap)} per bill • ${offer.days}`
          : `Cap bank se confirm karein • ${offer.days}`}
      </p>
      <Link
        href="/mere-cards"
        className="shrink-0 rounded-full border-2 border-pine px-5 py-2.5 text-sm font-bold text-pine transition hover:bg-pine hover:text-cream"
      >
        Mere Cards
      </Link>
    </div>
  );
}
