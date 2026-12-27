"use client";

import { useState } from "react";
import { logoForMerchant } from "@/lib/merchant-logos";

/* Merchant pehchan avatar:
   - Agar merchant ka verified asal logo hai (merchant-logos.ts) to woh
     dikhta hai, lazy load, safed dabbe mein.
   - Logo load na ho ya merchant list mein na ho to designed monogram
     (naam ke pehle haroof, category ke rang mein) — toota icon ya
     khaali jagah kabhi nahi, jhooti/stock photo kabhi nahi. */

const SKIP = new Set(["the", "a", "an", "and", "&", "of"]);

export function merchantInitials(name: string): string {
  const words = name
    .replace(/[.'’]/g, "")
    .split(/[\s\-/]+/)
    .filter((w) => w && !SKIP.has(w.toLowerCase()));
  if (words.length === 0) return "?";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

const SIZES = {
  sm: "h-9 w-9 rounded-xl text-[13px]",
  md: "h-12 w-12 rounded-2xl text-base",
  lg: "h-16 w-16 rounded-[20px] text-[22px]",
} as const;

export default function MerchantAvatar({
  slug,
  name,
  tone,
  size = "md",
  className = "",
}: {
  slug: string;
  name: string;
  /** category tone classes, masalan "bg-gold text-[#3a2a00]" */
  tone: string;
  size?: keyof typeof SIZES;
  className?: string;
}) {
  const logo = logoForMerchant(slug);
  const [failed, setFailed] = useState(false);

  if (logo && !failed) {
    return (
      <span
        className={`flex shrink-0 items-center justify-center overflow-hidden border border-sage bg-white p-1 ${SIZES[size]} ${className}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- remote official logo, static export */}
        <img
          src={logo.logoUrl}
          alt={`${name} logo`}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="max-h-full max-w-full object-contain"
          onError={() => setFailed(true)}
        />
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center font-display font-black tracking-wide ${tone} ${SIZES[size]} ${className}`}
    >
      {merchantInitials(name)}
    </span>
  );
}
