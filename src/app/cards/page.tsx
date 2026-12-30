import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { FaqSection } from "@/components/Seo";
import Link from "next/link";
import { ArrowRight, CreditCard } from "lucide-react";
import Reveal from "@/components/Reveal";
import { PageHero, SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { banks, cardDisplayName, cardsByBank, offersByCard } from "@/lib/data";
import { cardFees, feeLabel } from "@/lib/card-fees";

export const metadata: Metadata = pageMetadata({
  title: "Bank Cards in Pakistan — Har Card Ki Deals | BachatCard.pk",
  description:
    "25 banks aur wallets ke cards, har card ki asal listed deals ke saath — konsay card par kitni deals aur kitna discount hai, cap aur din ke saath. Apna card chunein aur deals dekhein.",
  keywords: ["bank cards Pakistan", "debit card discounts", "credit card offers Pakistan", "konsa card best hai"],
  path: "/cards",
});

export default function CardsPage() {
  const groups = banks
    .map((bank) => ({
      bank,
      cards: cardsByBank(bank.slug)
        .map((card) => ({ card, count: offersByCard(card.slug).length }))
        .sort((a, b) => b.count - a.count),
    }))
    .filter((g) => g.cards.length)
    .sort(
      (a, b) =>
        b.cards.reduce((s, c) => s + c.count, 0) - a.cards.reduce((s, c) => s + c.count, 0)
    );
  const totalCards = groups.reduce((s, g) => s + g.cards.length, 0);

  return (
    <>
      <SiteHeader />
      <Reveal />
      <main className="flex-1">
        <PageHero
          kicker="Cards"
          title={
            <>
              Har card ki <em className="italic text-gold">deals</em>, aik jagah
            </>
          }
          intro={`${totalCards} cards par deals listed hain — apna card chunein aur dekhein us par kitni deals aur kitna discount hai, cap aur din ke saath. Ginati asal hai, barhai nahi gayi.`}
          crumbs={[{ label: "Home", href: "/" }, { label: "Cards" }]}
        />
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          {groups.map(({ bank, cards }) => (
            <div key={bank.slug} className="mb-12">
              <div data-reveal className="mb-5 flex flex-wrap items-end justify-between gap-3">
                <h2 className="font-display text-3xl font-black tracking-tight text-ink">
                  {bank.name}
                </h2>
                <Link
                  href={`/banks/${bank.slug}`}
                  className="inline-flex items-center gap-1 font-bold text-emerald transition hover:gap-2"
                >
                  {bank.short} ki saari deals <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
              <ul data-reveal className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {cards.map(({ card, count }) => (
                  <li key={card.slug}>
                    <Link
                      href={`/cards/${card.slug}`}
                      className="flex items-center gap-3 rounded-2xl border border-sage bg-paper px-5 py-4 font-semibold text-ink transition hover:-translate-y-0.5 hover:border-emerald hover:text-emerald"
                    >
                      <CreditCard size={20} className="shrink-0 text-emerald" aria-hidden="true" />
                      <span className="min-w-0 flex-1 leading-snug">
                        {cardDisplayName(card, bank)}
                        <span className="mt-0.5 block text-[13px] font-bold text-ink/70">
                          {card.type} • {count} {count === 1 ? "deal" : "deals"} listed
                        </span>
                        <span className="mt-0.5 block text-[13px] font-semibold text-ink/60">
                          {feeLabel(cardFees[card.slug])}
                        </span>
                      </span>
                      <ArrowRight size={16} className="shrink-0 text-gold-deep" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
        <FaqSection
          faqs={[
            {
              q: "Discounts ke liye konsa card best hai?",
              a: "Ye aap ke kharchay aur sheher par hai. Konsa Card Loon quiz mein 4 sawalon ka jawab dein — hum asal listed deals gin kar top cards tartib se dikhayein ge. Jahan bank ki official fee mili hai wahan fee bhi likhi hoti hai, warna bank se confirm karein.",
            },
            {
              q: "Kya har card par deals hain?",
              a: `Is waqt ${totalCards} cards par deals listed hain — 25 banks aur wallets. Har card ke page par usi card ki deals hain, cap, din aur last-checked date ke saath.`,
            },
          ]}
          heading="Cards — aam sawal"
        />
      </main>
      <SiteFooter />
    </>
  );
}
