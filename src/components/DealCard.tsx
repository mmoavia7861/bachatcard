"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, BadgeCheck, CalendarClock, CreditCard, MapPin } from "lucide-react";
import type { Deal } from "@/lib/data";
import { usePrefs } from "@/lib/prefs";
import ReportButton from "@/components/ReportButton";
import MerchantAvatar from "@/components/MerchantAvatar";

export default function DealCard({ deal, headingLevel = 3 }: { deal: Deal; headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const ref = useRef<HTMLElement>(null);
  const { ready, myCards } = usePrefs();
  const isMyCard = ready && myCards.includes(deal.cardSlug);

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${px * 9}deg) rotateX(${-py * 9}deg) translateY(-4px)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  return (
    <article
      ref={ref}
      data-deal
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`deal-card group relative flex overflow-hidden rounded-3xl border bg-paper ${
        isMyCard ? "border-emerald shadow-[0_18px_40px_-22px_rgba(11,107,58,0.55)]" : "border-sage"
      }`}
    >
      {/* coupon stub */}
      <div className={`relative flex w-[104px] shrink-0 flex-col items-center justify-center gap-1 px-2 py-6 text-center sm:w-[124px] ${deal.tone}`}>
        <span className="font-display text-4xl font-black leading-none sm:text-5xl">
          {deal.discount}
          <span className="text-2xl align-top">%</span>
        </span>
        <span className="text-[11px] font-black tracking-[0.22em]">OFF</span>
        <span className="mt-2 rounded-full border border-current px-2 py-0.5 text-[10px] font-bold opacity-90">
          {deal.category}
        </span>
        {/* perforation */}
        <span className="absolute -right-[9px] top-0 h-full border-r-2 border-dashed border-cream/70" aria-hidden="true" />
        <span className="absolute -right-[11px] -top-[11px] h-[22px] w-[22px] rounded-full bg-cream" aria-hidden="true" />
        <span className="absolute -bottom-[11px] -right-[11px] h-[22px] w-[22px] rounded-full bg-cream" aria-hidden="true" />
      </div>

      <div className="min-w-0 flex-1 p-5">
        {isMyCard && (
          <p className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-emerald px-3 py-1 text-[11px] font-black uppercase tracking-wide text-cream">
            <CreditCard size={13} aria-hidden="true" />
            Aap ke card par {deal.discount}% off
          </p>
        )}
        <div className="flex items-center gap-3">
          <MerchantAvatar slug={deal.merchantSlug} name={deal.merchant} tone={deal.tone} />
          <Heading className="min-w-0 font-display text-[22px] font-bold leading-tight text-ink">
            <Link href={`/merchants/${deal.merchantSlug}`} className="transition hover:text-emerald">
              {deal.merchant}
            </Link>
          </Heading>
        </div>
        <p className="mt-2 text-sm font-semibold text-emerald">
          <Link href={`/banks/${deal.bankSlug}`} className="transition hover:underline">
            {deal.bank}
          </Link>{" "}
          <span className="font-medium text-ink/70">• {deal.card}</span>
        </p>
        <p className="mt-2 flex items-center gap-1.5 text-[13px] text-ink/70">
          <MapPin size={14} className="shrink-0 text-gold-deep" aria-hidden="true" />
          {deal.cities}
        </p>
        <dl className="mt-4 grid grid-cols-3 gap-2 border-t border-dashed border-sage pt-3 text-[12px]">
          <div>
            <dt className="font-bold uppercase tracking-wide text-ink/70">Cap</dt>
            <dd className="mt-0.5 font-bold text-ink">{deal.cap}</dd>
          </div>
          <div>
            <dt className="font-bold uppercase tracking-wide text-ink/70">Din</dt>
            <dd className="mt-0.5 font-bold text-ink">{deal.days}</dd>
          </div>
          <div>
            <dt className="font-bold uppercase tracking-wide text-ink/70">Expiry</dt>
            <dd className="mt-0.5 font-bold text-clay">{deal.expiry}</dd>
          </div>
        </dl>
        <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[12px] font-semibold text-ink/70">
          <span className="flex items-center gap-1.5">
            <BadgeCheck size={14} className="text-leaf" aria-hidden="true" />
            {deal.source}
            <span className="inline-flex items-center gap-1 font-medium">
              <CalendarClock size={13} aria-hidden="true" /> {deal.checked}
            </span>
          </span>
          <ReportButton
            compact
            offerId={deal.offerId}
            merchantSlug={deal.merchantSlug}
            merchantName={deal.merchant}
          />
          <Link
            href={`/merchants/${deal.merchantSlug}`}
            aria-label={`${deal.merchant} ki deal dekhein`}
            className="ml-auto inline-flex items-center gap-1 font-black text-emerald transition hover:gap-2"
          >
            Deal dekhein <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </p>
      </div>
    </article>
  );
}
