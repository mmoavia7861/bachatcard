import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbLd, itemListLd } from "@/lib/seo";
import { AnswerBlock, FaqSection, JsonLd, RelatedLinks } from "@/components/Seo";
import { Suspense } from "react";
import DealsExplorer from "@/components/DealsExplorer";
import Reveal from "@/components/Reveal";
import { PageHero, SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { allOffers } from "@/lib/data";

export const metadata: Metadata = pageMetadata({
  title: "Bank Card Discounts in Pakistan (Dec 2026): 797 Verified Deals | BachatCard.pk",
  description:
    "Pakistan ke 25 banks aur wallets ki card deals — khana, shopping, travel, health aur zyada. Har deal par discount, cap, din aur last-checked date saaf likhi hui. Category, city ya bank se filter karein. 100% free.",
  keywords: ["bank card deals Pakistan", "card discounts", "restaurant discounts Pakistan", "debit card offers"],
  path: "/deals",
});

export default function DealsPage() {
  const offers = allOffers();
  return (
    <>
      <SiteHeader />
      <Reveal />
      <main className="flex-1">
        <PageHero
          kicker="Saari Deals"
          title={
            <>
              Har deal, <em className="italic text-gold">sachay numbers</em> ke saath
            </>
          }
          intro="25 banks aur wallets, 474 jaghein, 20 cities. Neeche woh deals hain jo is waqt listed hain — har aik par cap, din, expiry aur last-checked date likhi hai."
          crumbs={[{ label: "Home", href: "/" }, { label: "Deals" }]}
        />
                <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Deals", path: "/deals" }])} />
        <AnswerBlock>
          <strong>Seedha jawab:</strong> BachatCard par is waqt <strong>797 verified bank card deals</strong> listed hain —
          25 banks aur wallets, 474 jaghein, 20 cities (14 Dec 2026 tak). Har deal bank ki official website se check ki
          gayi hai; discount, cap, valid din aur last-checked date har deal par saaf likhi hai. Neeche category, city ya
          bank se filter karein.
        </AnswerBlock>
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <Suspense
            fallback={
              <p className="py-10 text-center font-semibold text-ink/55">Deals load ho rahi hain…</p>
            }
          >
            <DealsExplorer offers={offers} />
          </Suspense>
        </section>
        <FaqSection faqs={[
          { q: "Pakistan mein bank card discounts kahan milte hain?", a: "BachatCard par 25 banks aur wallets ki 797 verified deals listed hain — 474 jaghon par, 20 cities mein (14 Dec 2026 tak). Category, city ya bank se filter kar ke apni deal dhoondein; har deal par discount, cap, valid din aur last-checked date likhi hoti hai." },
          { q: "Card discount lete waqt cap ka kya matlab hai?", a: "Cap woh zyada se zyada raqam hai jitni bachat aik bill par mil sakti hai. Masalan 50% off cap Rs. 3,000 ka matlab hai ke bill kitna bhi bara ho, bachat Rs. 3,000 se zyada nahi hogi. Jahan bank ne cap nahi diya, wahan deal par saaf likha hai ke bank se confirm karein." },
          { q: "Kya ye deals asal hain?", a: "Har deal bank ki official website ya official deals portal se li gayi hai (NayaPay ki deals us ki official social media se). Last-checked date har deal par hai. Banks offers badal sakte hain, is liye counter par confirm kar lena behtar hai." },
        ]} />
        <RelatedLinks heading="Bank, sheher aur category se deals" links={[
          { label: "HBL card discounts", href: "/banks/hbl" }, { label: "Meezan card discounts", href: "/banks/meezan-bank" },
          { label: "Easypaisa discounts", href: "/banks/easypaisa" }, { label: "JazzCash discounts", href: "/banks/jazzcash" },
          { label: "Card discounts in Karachi", href: "/cities/karachi" }, { label: "Card discounts in Lahore", href: "/cities/lahore" },
          { label: "Card discounts in Islamabad", href: "/cities/islamabad" }, { label: "Khana deals", href: "/categories/khana" },
          { label: "Konsa card loon?", href: "/konsa-card" },
        ]} />
      </main>
      <SiteFooter />
    </>
  );
}
