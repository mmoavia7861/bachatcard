import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { FaqSection } from "@/components/Seo";
import Reveal from "@/components/Reveal";
import { PageHero, SiteFooter, SiteHeader } from "@/components/SiteChrome";
import MereCardsClient, {
  type BankGroup,
  type CityOption,
} from "@/components/mere-cards/MereCardsClient";
import { allOffers, banks, cards, cities, offersByCity } from "@/lib/data";

export const metadata: Metadata = pageMetadata({
  title: "Mere Cards — Apne Cards Ki Deals | BachatCard.pk",
  description:
    "Apne bank cards select karein aur sirf unhi ki deals aik jagah dekhein — koi card number nahi, sirf card ka naam, selection isi browser mein save hoti hai. Sheher select kar ke qareeb ki deals bhi dekhein. 100% free.",
  keywords: [
    "mere cards deals",
    "apne card ki deals",
    "bank card discounts Pakistan",
    "qareeb ki deals",
  ],
  path: "/mere-cards",
});

export default function MereCardsPage() {
  const offers = allOffers();

  // Har card ki asal deals ginati + sab se zyada discount, offers se gin kar.
  const cardStats = new Map<string, { count: number; max: number }>();
  for (const offer of offers) {
    const stat = cardStats.get(offer.cardSlug) ?? { count: 0, max: 0 };
    stat.count += 1;
    stat.max = Math.max(stat.max, offer.discount);
    cardStats.set(offer.cardSlug, stat);
  }

  const bankGroups: BankGroup[] = banks
    .map((bank) => {
      const bankCards = cards
        .filter((card) => card.bankSlug === bank.slug)
        .map((card) => ({
          slug: card.slug,
          name: card.name,
          type: card.type,
          dealCount: cardStats.get(card.slug)?.count ?? 0,
          maxDiscount: cardStats.get(card.slug)?.max ?? 0,
        }))
        .sort((a, b) => b.dealCount - a.dealCount || a.name.localeCompare(b.name));
      return {
        slug: bank.slug,
        name: bank.name,
        type: bank.type,
        totalDeals: bankCards.reduce((sum, card) => sum + card.dealCount, 0),
        cards: bankCards,
      };
    })
    .sort((a, b) => b.totalDeals - a.totalDeals || a.name.localeCompare(b.name));

  const cityOptions: CityOption[] = cities
    .map((city) => ({
      slug: city.slug,
      name: city.name,
      dealCount: offersByCity(city.slug).length,
    }))
    .sort((a, b) => b.dealCount - a.dealCount || a.name.localeCompare(b.name));

  return (
    <>
      <SiteHeader />
      <Reveal />
      <main className="flex-1">
        <PageHero
          kicker="Mere Cards"
          title={
            <>
              Sirf aap ke cards ki <em className="italic text-gold">deals</em>
            </>
          }
          intro="Jo cards aap ke paas hain, woh select karein — phir har dafa yahin un ki saari listed deals milengi, sab se zyada discount wali sab se pehle. Koi card number nahi, koi account nahi."
          crumbs={[{ label: "Home", href: "/" }, { label: "Mere Cards" }]}
        />
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <MereCardsClient bankGroups={bankGroups} cityOptions={cityOptions} offers={offers} />
        </section>
        <FaqSection faqs={[
          { q: "Kya mujhe card number dena hoga?", a: "Bilkul nahi. Sirf card ka naam select karein (masalan HBL Visa Debit). Card number, CVV ya password kabhi nahi manga jata. Selection sirf aap ke browser mein save hoti hai." },
          { q: "Mere Cards se kya faida hai?", a: "Website sirf aap ke cards ki deals dikhati hai, sab se zyada discount wali pehle. Har merchant page par bhi pata chal jata hai ke aap ke card par kitna off hai — deals miss nahi hotin." },
        ]} />
      </main>
      <SiteFooter />
    </>
  );
}
