import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { FaqSection } from "@/components/Seo";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { PageHero, SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { cities, offersByCity } from "@/lib/data";

export const metadata: Metadata = pageMetadata({
  title: "Card Discounts by City in Pakistan — 20 Cities | BachatCard.pk",
  description:
    "Karachi, Lahore, Islamabad se le kar chotay shehron tak — har city ki asal bank card deals, ginati barhaye baghair. Apna sheher chunein aur deals cap aur din ke saath dekhein.",
  keywords: ["card discounts Karachi", "restaurant discounts Lahore", "bank offers Islamabad", "deals by city Pakistan"],
  path: "/cities",
});

export default function CitiesPage() {
  const withCounts = cities
    .map((c) => ({ ...c, count: offersByCity(c.slug).length }))
    .sort((a, b) => b.count - a.count);

  return (
    <>
      <SiteHeader />
      <Reveal />
      <main className="flex-1">
        <PageHero
          kicker="Cities"
          title={
            <>
              Pura Pakistan, <em className="italic text-gold">sachay numbers</em>
            </>
          }
          intro="20 cities cover hain. Choti city ke page par sirf usi city ki asal deals milti hain — Karachi wali ginati chotay sheher par nahi lagayi jati."
          crumbs={[{ label: "Home", href: "/" }, { label: "Cities" }]}
        />
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <ul data-reveal className="grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
            {withCounts.map((c) => (
              <li key={c.slug} className="border-b border-sage">
                <Link
                  href={`/cities/${c.slug}`}
                  className="group flex items-baseline justify-between gap-3 py-4"
                >
                  <span>
                    <span className="font-display text-2xl font-bold text-ink transition group-hover:text-emerald">
                      {c.name}
                    </span>
                    <span className="ml-2 text-[13px] font-semibold text-ink/45">{c.province}</span>
                  </span>
                  <span className="flex shrink-0 items-center gap-2 text-sm font-semibold text-ink/55">
                    {c.count} deals listed
                    <ArrowRight
                      size={16}
                      className="text-gold-deep transition group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-2xl text-ink/60">
            Ginati sirf un deals ki hai jo is waqt listed hain aur bank ki official website se
            check ki gayi hain. Jaise jaise nayi deals add hongi, numbers khud barhte jayein ge —
            hum pehle se barha kar nahi likhte.
          </p>
        </section>
        <FaqSection faqs={[
          { q: "Kin shehron mein card discounts listed hain?", a: "20 cities cover hain — Karachi, Lahore, Islamabad, Rawalpindi, Faisalabad, Multan aur baaki. Har city ke page par sirf usi city ki asal deals hain (pure Pakistan wali jaghein shamil), ginati barhaye baghair." },
        ]} />
      </main>
      <SiteFooter />
    </>
  );
}
