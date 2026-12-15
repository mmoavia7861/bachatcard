"use client";

import { useMemo, useState } from "react";
import DealCard from "@/components/DealCard";
import { offers as allRawOffers, offerToDeal, toView } from "@/lib/data";

const PAGE_SIZE = 24;

/**
 * Deals grid "aur dikhayein" pagination ke saath.
 * Sirf offer IDs props mein aati hain (data client bundle se resolve hota
 * hai) — is liye bari listing pages (Karachi, Khana) ki HTML halki rehti
 * hai: server par pehli 24 deals render hoti hain, baaki button se.
 */
export default function OfferGrid({
  offerIds,
  initial = PAGE_SIZE,
  headingLevel = 3,
}: {
  offerIds: string[];
  initial?: number;
  headingLevel?: 2 | 3;
}) {
  const [visible, setVisible] = useState(initial);

  const deals = useMemo(() => {
    const byId = new Map(allRawOffers.map((o) => [o.id, o]));
    return offerIds
      .map((id) => byId.get(id))
      .filter((o): o is NonNullable<typeof o> => Boolean(o))
      .map((o) => offerToDeal(toView(o)));
  }, [offerIds]);

  if (!deals.length) {
    return (
      <div className="rounded-3xl border border-dashed border-sage bg-paper px-6 py-14 text-center">
        <p className="font-display text-2xl font-bold text-ink">Yahan abhi koi deal listed nahi</p>
        <p className="mx-auto mt-2 max-w-md text-ink/70">
          Hum ginati barha kar nahi dikhate — jab bank ki website par asal offer aayegi, yahin
          cap aur din ke saath nazar aayegi.
        </p>
      </div>
    );
  }

  const shown = deals.slice(0, Math.max(visible, initial));
  const remaining = deals.length - shown.length;

  return (
    <>
      <div data-deals-grid className="grid gap-5 lg:grid-cols-2">
        {shown.map((deal) => (
          <DealCard key={deal.offerId} deal={deal} headingLevel={headingLevel} />
        ))}
      </div>
      {remaining > 0 && (
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setVisible((v) => v + PAGE_SIZE)}
            className="inline-flex rounded-full border-2 border-pine px-7 py-3 font-bold text-pine transition hover:bg-pine hover:text-cream"
          >
            Aur deals dikhayein ({remaining} baaki)
          </button>
          <p className="mt-2 text-sm font-semibold text-ink/70">
            {shown.length} / {deals.length} deals dikh rahi hain
          </p>
        </div>
      )}
    </>
  );
}
