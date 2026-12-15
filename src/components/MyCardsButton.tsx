"use client";

import Link from "next/link";
import { CreditCard } from "lucide-react";
import { usePrefs } from "@/lib/prefs";

/** Header ka "Mere Cards" button — selected cards ki ginati ke saath. */
export default function MyCardsButton() {
  const { ready, myCards } = usePrefs();
  const count = ready ? myCards.length : 0;
  return (
    <Link
      href="/mere-cards"
      className="relative inline-flex min-h-10 items-center gap-1 whitespace-nowrap rounded-full bg-pine px-2.5 py-2.5 text-[12px] font-bold text-cream shadow-lg shadow-pine/25 transition hover:bg-emerald min-[400px]:gap-1.5 min-[400px]:px-3 min-[400px]:text-[13px] sm:gap-2 sm:px-5 sm:text-sm"
      aria-label={count ? `Mere Cards — ${count} cards select hain` : "Mere Cards"}
    >
      <CreditCard size={17} aria-hidden="true" />
      Mere Cards
      {count > 0 && (
        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 text-[11px] font-black text-[#3a2a00]">
          {count}
        </span>
      )}
    </Link>
  );
}
