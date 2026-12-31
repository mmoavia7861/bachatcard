import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbLd, itemListLd } from "@/lib/seo";
import { AnswerBlock, FaqSection, JsonLd, RelatedLinks } from "@/components/Seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CreditCard, ExternalLink } from "lucide-react";
import OfferGrid from "@/components/OfferGrid";
import Reveal from "@/components/Reveal";
import { PageHero, SiteFooter, SiteHeader } from "@/components/SiteChrome";
import {
  bankBySlug,
  cardBySlug,
  cardDisplayName,
  cards,
  cardsByBank,
  categories,
  offersByCard,
} from "@/lib/data";
import { cardFees, feeLabel } from "@/lib/card-fees";
import { formatDate } from "@/lib/data";

export function generateStaticParams() {
  return cards.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const card = cardBySlug(slug);
  if (!card) return { title: "Card nahi mila | BachatCard.pk" };
  const bank = bankBySlug(card.bankSlug)!;
  const name = cardDisplayName(card, bank);
  const list = offersByCard(slug);
  const best = list[0];
  return pageMetadata({
    title: `${name} Discounts (Dec 2026): ${list.length} Deals${best ? `, ${best.discount}% Tak Off` : ""} | BachatCard.pk`,
    description: `${name} (${card.type}, ${bank.name}) par ${list.length} listed deals${best ? ` — behtareen ${best.discount}% off ${best.merchant.name} par` : ""}. Har offer par cap, din aur last-checked date saaf likhi hui.`,
    keywords: [
      `${name} discounts`,
      `${name} offers`,
      `${bank.short} card discounts`,
      `${card.name} Pakistan`,
    ],
    path: `/cards/${slug}`,
  });
}

export default async function CardPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const card = cardBySlug(slug);
  if (!card) notFound();
  const bank = bankBySlug(card.bankSlug)!;
  const name = cardDisplayName(card, bank);

  const list = offersByCard(slug);
  const best = list[0];
  const avg = list.length
    ? Math.round(list.reduce((sum, o) => sum + o.discount, 0) / list.length)
    : 0;
  const byCategory = categories
    .map((c) => ({ category: c, offers: list.filter((o) => o.category.slug === c.slug) }))
    .filter((g) => g.offers.length)
    .sort((a, b) => b.offers.length - a.offers.length);
  const relatedCards = cardsByBank(bank.slug).filter((c) => c.slug !== card.slug);
  const fee = cardFees[card.slug];

  return (
    <>
      <SiteHeader />
      <Reveal />
      <main className="flex-1">
        <PageHero
          kicker={`${bank.name} • ${card.type} Card`}
          title={
            <>
              {name} <em className="italic text-gold">discounts</em>
            </>
          }
          intro={`${name} par is waqt ${list.length} deals listed hain${best ? ` — sab se zyada ${best.discount}% off ${best.merchant.name} par` : ""}. Har deal bank ki official website se check ki gayi hai, cap aur last-checked date ke saath.`}
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Banks", href: "/banks" },
            { label: bank.name, href: `/banks/${bank.slug}` },
            { label: name },
          ]}
        />

        <JsonLd data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Banks", path: "/banks" },
          { name: bank.name, path: `/banks/${bank.slug}` },
          { name, path: `/cards/${card.slug}` },
        ])} />
        <JsonLd data={itemListLd(`${name} discounts`, list.map((o) => ({ name: `${o.merchant.name} — ${o.discount}% off`, path: `/merchants/${o.merchant.slug}` })))} />
        <AnswerBlock>
          <strong>Seedha jawab:</strong> {name} par is waqt <strong>{list.length} verified deals</strong> listed hain
          {best ? (
            <>
              {" "}— sab se zyada discount <strong>{best.discount}% off</strong> {best.merchant.name} par
              {best.cap ? <> (cap Rs. {best.cap.toLocaleString("en-PK")})</> : null}, average discount{" "}
              <strong>{avg}%</strong> hai
            </>
          ) : null}
          . Har deal cap, valid din aur last-checked date ke saath hai. {feeLabel(fee)}
          {fee?.eligibility ? <> — eligibility: {fee.eligibility}</> : null}.
        </AnswerBlock>

        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">

          <div data-reveal className="mb-10 rounded-3xl border border-sage bg-paper p-6 sm:p-8">
            <h2 className="font-display text-2xl font-black tracking-tight text-ink">Fee aur eligibility</h2>
            <dl className="mt-4 grid gap-4 sm:grid-cols-3">
              <div>
                <dt className="text-[12px] font-black uppercase tracking-[0.14em] text-gold-deep">Saalana fee</dt>
                <dd className="mt-1 font-bold text-ink">{fee && fee.annualFee !== null ? (fee.annualFee === 0 ? "Muft" : `Rs. ${fee.annualFee.toLocaleString("en-PK")}`) : "Bank se confirm karein"}{fee?.feeNote ? <span className="block text-sm font-semibold text-ink/60">{fee.feeNote}</span> : null}</dd>
              </div>
              <div>
                <dt className="text-[12px] font-black uppercase tracking-[0.14em] text-gold-deep">Joining / issuance fee</dt>
                <dd className="mt-1 font-bold text-ink">{fee && fee.joiningFee != null ? (fee.joiningFee === 0 ? "Muft" : `Rs. ${fee.joiningFee.toLocaleString("en-PK")}`) : "Bank se confirm karein"}</dd>
              </div>
              <div>
                <dt className="text-[12px] font-black uppercase tracking-[0.14em] text-gold-deep">Eligibility</dt>
                <dd className="mt-1 font-bold text-ink">{fee?.eligibility ?? "Bank se confirm karein"}</dd>
              </div>
            </dl>
            <p className="mt-4 text-[13px] font-semibold text-ink/55">
              {fee && fee.sourceUrl ? <>Fee aur eligibility bank ki official website / Schedule of Charges se liye gaye hain ({formatDate(fee.checked)} ko check kiye) — <a href={fee.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-black text-emerald hover:underline">official source <ExternalLink size={12} aria-hidden="true" /></a>. Bank fee badal sakta hai, apply karne se pehle confirm karein.</> : "Is card ki fee bank ki official website par wazeh nahi mili, is liye hum andaza nahi lagate — apply karne se pehle bank se confirm karein."}
            </p>
          </div>
          {byCategory.length > 1 && (
            <div data-reveal className="mb-10 flex flex-wrap gap-2.5" aria-label="Categories">
              {byCategory.map(({ category, offers }) => (
                <span
                  key={category.slug}
                  className="rounded-full border border-sage bg-paper px-4 py-2 text-sm font-semibold text-ink/70"
                >
                  {category.name}: {offers.length} {offers.length === 1 ? "deal" : "deals"}
                </span>
              ))}
            </div>
          )}

          <h2 data-reveal className="mb-6 font-display text-3xl font-black tracking-tight text-ink">
            {name} ki saari deals{" "}
            <span className="text-lg font-bold text-ink/70">— {list.length} deals</span>
          </h2>
          <OfferGrid offerIds={list.map((o) => o.id)} />

          {relatedCards.length > 0 && (
            <div data-reveal className="mt-16">
              <h2 className="font-display text-3xl font-black tracking-tight text-ink">
                {bank.short} ke doosray cards
              </h2>
              <ul className="mt-5 flex flex-wrap gap-3">
                {relatedCards.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/cards/${c.slug}`}
                      className="flex items-center gap-2.5 rounded-2xl border border-sage bg-paper px-4 py-3 font-semibold text-ink transition hover:border-emerald hover:text-emerald"
                    >
                      <CreditCard size={18} className="text-emerald" aria-hidden="true" />
                      {cardDisplayName(c, bank)}
                      <span className="rounded-full bg-mint px-2 py-0.5 text-[11px] font-black uppercase tracking-wide text-emerald">
                        {c.type}
                      </span>
                      <span className="text-[13px] font-bold text-ink/70">
                        {offersByCard(c.slug).length} deals
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div
            data-reveal
            className="mt-16 rounded-3xl border border-sage bg-mint/60 px-6 py-8 text-center"
          >
            <p className="font-display text-2xl font-bold text-ink">
              Ye card aap ke paas hai?
            </p>
            <p className="mx-auto mt-2 max-w-xl text-ink/70">
              Mere Cards mein add kar lein — is ki deals har dafa aik jagah milengi, baghair card
              number diye. Ya quiz se dekhein konsa card sab se zyada bachat deta hai.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link
                href="/mere-cards"
                className="inline-flex rounded-full bg-pine px-7 py-3.5 font-bold text-cream transition hover:bg-emerald"
              >
                Mere Cards mein add karein
              </Link>
              <Link
                href="/konsa-card"
                className="inline-flex rounded-full border-2 border-pine px-7 py-3.5 font-bold text-pine transition hover:bg-pine hover:text-cream"
              >
                Konsa card loon?
              </Link>
            </div>
          </div>
        </section>

        <FaqSection
          faqs={[
            {
              q: `${name} par sab se zyada discount kitna hai?`,
              a: best
                ? `Is waqt listed deals mein sab se zyada discount ${best.discount}% hai — ${best.merchant.name} par${best.cap ? `, cap Rs. ${best.cap.toLocaleString("en-PK")}` : ""}, valid din: ${best.days}. Har deal ki cap, din aur last-checked date deal par likhi hoti hai.`
                : `${name} par abhi koi verified deal listed nahi hai — hum ginati nahi barhate.`,
            },
            {
              q: `${name} par kul kitni deals hain?`,
              a: `${name} par ${list.length} deals listed hain, average discount ${avg}% hai. Ye deals ${bank.name} ki official website ya official deals portal se check ki gayi hain (31 Dec 2026 tak).`,
            },
            {
              q: `${name} ki fees kitni hai?`,
              a: fee && fee.annualFee !== null ? `${feeLabel(fee)} — bank ki official website / Schedule of Charges se, ${formatDate(fee.checked)} ko check ki gayi.${fee.eligibility ? ` Eligibility: ${fee.eligibility}.` : ""} Bank fee badal sakta hai, apply karne se pehle confirm karein.` : "Is card ki fee bank ki official website par wazeh nahi mili, is liye hum andaza nahi lagate — fees aur eligibility bank se confirm karein.",
            },
          ]}
          heading={`${name} — aam sawal`}
        />
        <RelatedLinks
          heading="Aur deals dekhein"
          links={[
            { label: `${bank.name} ki saari deals`, href: `/banks/${bank.slug}` },
            { label: "Saari deals", href: "/deals" },
            { label: "Konsa card loon?", href: "/konsa-card" },
            ...categories.slice(0, 4).map((c) => ({ label: `${c.name} deals`, href: `/categories/${c.slug}` })),
          ]}
        />
      </main>
      <SiteFooter />
    </>
  );
}
