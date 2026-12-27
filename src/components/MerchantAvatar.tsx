"use client";

import { useEffect, useRef, useState } from "react";
import { merchantLogoFiles } from "@/lib/merchant-logo-files";

/* Merchant pehchan avatar:
   - Asal logo self-hosted hai (public/logos/, build time par official
     website se download — scripts/fetch-merchant-logos.mjs). Remote
     logo site ki CSP (img-src 'self') block kar deti thi aur broken
     icon dikhta tha, is liye logo apni site se hi load hota hai.
   - Monogram hamesha neeche rehta hai; logo load ho jaye to upar
     aa jata hai. Logo fail ho (ya hydration se pehle error aa jaye)
     to img hide ho jati hai — broken icon/alt text kabhi nahi dikhta.
   - Jis merchant ka asal logo nahi mila, usay designed monogram
     (naam ke pehle haroof, category ke rang mein) milta hai. */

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
  const logoPath = merchantLogoFiles[slug];
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  /* Hydration se pehle load fail ho jaye to onError miss ho jata hai —
     mount par complete/naturalWidth check karke pakro. */
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  return (
    <span
      className={`relative flex shrink-0 items-center justify-center overflow-hidden font-display font-black tracking-wide ${tone} ${SIZES[size]} ${className}`}
    >
      <span aria-hidden="true">{merchantInitials(name)}</span>
      {logoPath && !failed && (
        // eslint-disable-next-line @next/next/no-img-element -- self-hosted logo, static export
        <img
          ref={imgRef}
          src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${logoPath}`}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full border border-sage bg-white object-contain p-1"
          onError={() => setFailed(true)}
        />
      )}
    </span>
  );
}
