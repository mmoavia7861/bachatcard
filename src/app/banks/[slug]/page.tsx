import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbLd, itemListLd } from "@/lib/seo";
import { AnswerBlock, FaqSection, JsonLd, RelatedLinks } from "@/components/Seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CreditCard } from "lucide-react";
import OfferGrid from "@/components/OfferGrid";
import Reveal from "@/components/Reveal";
import { PageHero, SiteFooter, SiteHeader } from "@/components/SiteChrome";
import {
  bankBySlug,
  banks,
  cardsByBank,
  categories,
  offersByBank,
} from "@/lib/data";

export function generateStaticParams() {
  return banks.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const bank = bankBySlug(slug);
  if (!bank) return { title: "Bank nahi mila | BachatCard.pk" };
  const list = offersByBank(slug);
  const best = list[0];
  return pageMetadata({
    title: `${bank.name} Card Discounts (Dec 2026): ${list.length} Deals${best ? `, ${best.discount}% Tak Off` : ""} | BachatCard.pk`,
    description: `${bank.name} ke debit aur credit cards par listed deals — khana, shopping, travel aur health. Har offer par cap, din aur expiry date saaf likhi hui. ${bank.blurb}`,
    keywords: [
      `${bank.name} card discounts`,
      `${bank.short} card offers`,
      `${bank.name} discounts Pakistan`,
    ],
    path: `/banks/${slug}`,
  });
}

export default async function BankPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const bank = bankBySlug(slug);
  if (!bank) notFound();

  const list = offersByBank(slug);
  const bankCards = cardsByBank(slug);
  const byCategory = categories
    .map((c) => ({ category: c, offers: list.filter((o) => o.category.slug === c.slug) }))
    .filter((g) => g.offers.length);

  return (
    <>
      <SiteHeader />
      <Reveal />
      <main className="flex-1">
        <PageHero
          kicker={`${bank.type} Bank`}
          title={
            <>
              {bank.name} card <em className="italic text-gold">discounts</em>
            </>
          }
          intro={`${bank.blurb} Neeche ${bank.name} ki ${list.length} listed deals hain — sab se zyada discount wali sab se oopar, har deal cap aur last-checked date ke saath.`}
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Banks", href: "/banks" },
            { label: bank.name },
          ]}
        />

                <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Banks", path: "/banks" }, { name: bank.name, path: `/banks/${bank.slug}` }])} />
        <JsonLd data={itemListLd(`${bank.name} card discounts`, list.map((o) => ({ name: `${o.merchant.name} — ${o.discount}% off (${bank.short} ${o.card.name})`, path: `/merchants/${o.merchant.slug}` })))} />
        <AnswerBlock>
          <strong>Seedha jawab:</strong> {bank.name} ki is waqt <strong>{list.length} verified deals</strong> listed hain
          {list[0] ? <> — sab se zyada discount <strong>{list[0].discount}% off</strong> {list[0].merchant.name} par ({bank.short} {list[0].card.name})</> : null}.
          Har deal bank ki official website se check ki gayi hai, cap, valid din aur last-checked date ke saath.
        </AnswerBlock>
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          {/* cards of this bank */}
          <div data-reveal className="mb-12">
            <h2 className="font-display text-3xl font-black tracking-tight text-ink">
              {bank.short} ke cards jin par deals hain
            </h2>
            <ul className="mt-5 flex flex-wrap gap-3">
              {bankCards.map((c) => {
                const count = list.filter((o) => o.cardSlug === c.slug).length;
                return (
                  <li key={c.slug}>
                    <Link
                      href={`/cards/${c.slug}`}
                      className="flex items-center gap-2.5 rounded-2xl border border-sage bg-paper px-4 py-3 font-semibold text-ink transition hover:border-emerald hover:text-emerald"
                    >
                      <CreditCard size={18} className="text-emerald" aria-hidden="true" />
                      {bank.short} {c.name}
                      <span className="rounded-full bg-mint px-2 py-0.5 text-[11px] font-black uppercase tracking-wide text-emerald">
                        {c.type}
                      </span>
                      <span className="text-[13px] font-bold text-ink/70">
                        {count} {count === 1 ? "deal" : "deals"}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {byCategory.map(({ category, offers }) => (
            <div key={category.slug} className="mb-14">
              <div data-reveal className="mb-6 flex flex-wrap items-end justify-between gap-3">
                <h2 className="font-display text-3xl font-black tracking-tight text-ink">
                  {category.name}{" "}
                  <span className="text-lg font-bold text-ink/70">
                    — {offers.length} {offers.length === 1 ? "deal" : "deals"}
                  </span>
                </h2>
                <Link
                  href={`/categories/${category.slug}`}
                  className="font-bold text-emerald transition hover:underline"
                >
                  Saari {category.name} deals →
                </Link>
              </div>
              <OfferGrid offerIds={offers.map((o) => o.id)} initial={8} />
            </div>
          ))}

          <div
            data-reveal
            className="rounded-3xl border border-sage bg-mint/60 px-6 py-8 text-center"
          >
            <p className="font-display text-2xl font-bold text-ink">
              Bill par konsa card sab se best hai?
            </p>
            <p className="mx-auto mt-2 max-w-xl text-ink/70">
              Bachat Ginain mein bill likhein — hum har card ki bachat gin kar tartib se laga dein
              ge.
            </p>
            <Link
              href="/#calculator"
              className="mt-5 inline-flex rounded-full bg-pine px-7 py-3.5 font-bold text-cream transition hover:bg-emerald"
            >
              Meri bachat ginain
            </Link>
          </div>
        </section>
        <FaqSection faqs={[
          { q: `${bank.name} par sab se zyada discount kitna hai?`, a: list[0] ? `Is waqt listed deals mein sab se zyada discount ${list[0].discount}% hai — ${list[0].merchant.name} par, ${bank.short} ${list[0].card.name} se${list[0].cap ? `, cap Rs. ${list[0].cap.toLocaleString("en-PK")}` : ""}. Har deal ki cap, din aur last-checked date deal par likhi hoti hai.` : `${bank.name} ki deals jald listed hon gi — abhi koi verified deal nahi hai, is liye hum ginati nahi barhate.` },
          { q: `${bank.name} ke konsay cards par deals hain?`, a: bankCards.length ? `${bank.name} ke ${bankCards.length} cards par deals listed hain: ${bankCards.map((c) => `${bank.short} ${c.name}`).join(", ")}.` : "Abhi koi card deal listed nahi." },
          { q: `Kya ${bank.name} ki deals verified hain?`, a: "Har deal bank ki official website ya official deals portal se li gayi hai, last-checked date ke saath. Jahan bank ne expiry ya cap nahi diya, wahan saaf likha hai ke bank se confirm karein — hum kuch invent nahi karte." },
        ]} heading={`${bank.name} — aam sawal`} />
        <RelatedLinks heading="Doosray banks aur categories" links={[
          ...banks.filter((b) => b.slug !== bank.slug).slice(0, 10).map((b) => ({ label: `${b.name} card discounts`, href: `/banks/${b.slug}` })),
          ...categories.map((c) => ({ label: `${c.name} deals`, href: `/categories/${c.slug}` })),
          { label: "Konsa card loon?", href: "/konsa-card" },
        ]} />
      </main>
      <SiteFooter />
    </>
  );
}
