"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Crown } from "lucide-react";

const CARDS = [
  { bank: "Bank Alfalah", card: "Premier Visa Infinite", pct: 50, cap: 25000 },
  { bank: "HBL", card: "World Elite Debit", pct: 40, cap: 10000 },
  { bank: "Meezan Bank", card: "Visa Infinite Debit", pct: 35, cap: 8000 },
  { bank: "Askari Bank", card: "World Credit Card", pct: 30, cap: 6000 },
  { bank: "UBL", card: "Visa Platinum Debit", pct: 25, cap: 5000 },
];

const fmt = (n: number) => "Rs. " + Math.round(n).toLocaleString("en-PK");

export default function Calculator() {
  const [bill, setBill] = useState(5000);

  const rows = useMemo(
    () =>
      CARDS.map((c) => ({ ...c, saving: Math.min((bill * c.pct) / 100, c.cap) })).sort(
        (a, b) => b.saving - a.saving
      ),
    [bill]
  );
  const best = rows[0];

  return (
    <div className="rounded-[28px] border border-white/15 bg-white/[0.06] p-6 shadow-2xl backdrop-blur-sm sm:p-8">
      <label htmlFor="bill" className="text-sm font-bold uppercase tracking-[0.14em] text-gold">
        Aap ka bill kitna hai?
      </label>
      <div className="mt-3 flex items-center gap-4">
        <input
          id="bill"
          type="range"
          min={500}
          max={50000}
          step={250}
          value={bill}
          onChange={(e) => setBill(Number(e.target.value))}
          className="h-2 flex-1 cursor-pointer"
          aria-label="Bill ki raqam select karein"
        />
        <output
          htmlFor="bill"
          className="min-w-[118px] rounded-xl bg-cream px-3 py-2 text-center font-display text-lg font-black text-pine"
        >
          {fmt(bill)}
        </output>
      </div>

      <ul className="mt-6 divide-y divide-white/10">
        {rows.map((r, i) => (
          <li key={r.card} className="flex items-center gap-3 py-3">
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[13px] font-black ${
                i === 0 ? "bg-gold text-[#3a2a00]" : "bg-white/10 text-cream/80"
              }`}
            >
              {i + 1}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[15px] font-bold text-cream">
                {r.bank} <span className="font-medium text-cream/60">• {r.card}</span>
                {i === 0 && (
                  <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-gold px-2 py-0.5 align-middle text-[10px] font-black uppercase tracking-wide text-[#3a2a00]">
                    <Crown size={11} aria-hidden="true" /> Sab se best
                  </span>
                )}
              </p>
              <p className="text-[12px] text-cream/55">
                {r.pct}% off • cap {fmt(r.cap)}
              </p>
            </div>
            <div className="text-right">
              <p className={`font-display text-lg font-black ${i === 0 ? "text-gold" : "text-cream"}`}>
                −{fmt(r.saving)}
              </p>
              <p className="text-[12px] text-cream/55">pay {fmt(bill - r.saving)}</p>
            </div>
          </li>
        ))}
      </ul>

      <p className="mt-5 rounded-2xl bg-pine/70 px-4 py-3 text-sm leading-relaxed text-mint">
        <strong className="text-gold">{best.bank}</strong> se is bill par{" "}
        <strong className="text-cream">{fmt(best.saving)}</strong> ki bachat — sirf{" "}
        {fmt(bill - best.saving)} pay karne hain.{" "}
        <span className="text-cream/55">(Misal ke tor par; asal deals har jagah alag hoti hain.)</span>
      </p>
      <Link
        href="/bill-calculator"
        className="mt-5 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-black text-[#3a2a00] transition hover:bg-[#ffc61a]"
      >
        Asal deals par bill ginain — Bill Calculator
        <ArrowRight size={17} aria-hidden="true" />
      </Link>
    </div>
  );
}
