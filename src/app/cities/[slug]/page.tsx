import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbLd, itemListLd } from "@/lib/seo";
import { AnswerBlock, FaqSection, JsonLd, RelatedLinks } from "@/components/Seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import OfferGrid from "@/components/OfferGrid";
import Reveal from "@/components/Reveal";
import { PageHero, SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { categories, cities, cityBySlug, offersByCity } from "@/lib/data";

export function generateStaticParams() {
  return cities.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const city = cityBySlug(slug);
  if (!city) return { title: "City nahi mili | BachatCard.pk" };
  const list = offersByCity(slug);
  return pageMetadata({
    title: `Card Discounts in ${city.name} (Dec 2026): ${list.length} Deals | BachatCard.pk`,
    description: `${city.name} mein bank card discounts — restaurants, shopping, health aur zyada. Har deal par discount, cap, din aur last-checked date saaf likhi hui. Sirf asal deals, ginati barhaye baghair.`,
    keywords: [
      `card discounts ${city.name}`,
      `restaurant discounts ${city.name}`,
      `bank offers ${city.name}`,
    ],
    path: `/cities/${slug}`,
  });
}

export default async function CityPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const city = cityBySlug(slug);
  if (!city) notFound();

  const list = offersByCity(slug);
  const byCategory = categories
    .map((c) => ({ category: c, offers: list.filter((o) => o.category.slug === c.slug) }))
    .filter((g) => g.offers.length);

  return (
    <>
      <SiteHeader />
      <Reveal />
      <main className="flex-1">
        <PageHero
          kicker={city.province}
          title={
            <>
              {city.name} mein card <em className="italic text-gold">discounts</em>
            </>
          }
          intro={`${city.name} ke liye ${list.length} deals listed hain — jo jaghein pure Pakistan mein hain wo bhi shamil hain. Har deal par cap, din aur last-checked date saaf likhi hai.`}
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Cities", href: "/cities" },
            { label: city.name },
          ]}
        />

                <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Cities", path: "/cities" }, { name: city.name, path: `/cities/${city.slug}` }])} />
        <JsonLd data={itemListLd(`Bank card discounts in ${city.name}`, list.map((o) => ({ name: `${o.merchant.name} — ${o.discount}% off (${o.bank.short})`, path: `/merchants/${o.merchant.slug}` })))} />
        <AnswerBlock>
          <strong>Seedha jawab:</strong> {city.name} mein is waqt <strong>{list.length} bank card deals</strong> listed hain
          {list[0] ? <> — sab se zyada <strong>{list[0].discount}% off</strong> {list[0].merchant.name} par ({list[0].bank.name} {list[0].card.name})</> : null}.
          Har deal cap, valid din aur last-checked date ke saath hai; ginati asal hai, barhai nahi gayi.
        </AnswerBlock>
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          {byCategory.length ? (
            byCategory.map(({ category, offers }) => (
              <div key={category.slug} className="mb-14">
                <div data-reveal className="mb-6 flex flex-wrap items-end justify-between gap-3">
                  <h2 className="font-display text-3xl font-black tracking-tight text-ink">
                    {category.name}{" "}
                    <span className="text-lg font-bold text-ink/45">
                      — {offers.length} {offers.length === 1 ? "deal" : "deals"}
                    </span>
                  </h2>
                  <Link
                    href={`/categories/${category.slug}`}
                    className="font-bold text-emerald transition hover:underline"
                  >
                    Pure Pakistan mein {category.name} deals →
                  </Link>
                </div>
                <OfferGrid offers={offers} />
              </div>
            ))
          ) : (
            <OfferGrid offers={[]} />
          )}

          <div
            data-reveal
            className="rounded-3xl border border-sage bg-mint/60 px-6 py-8 text-center"
          >
            <p className="font-display text-2xl font-bold text-ink">
              {city.name} mein koi deal miss ho rahi hai?
            </p>
            <p className="mx-auto mt-2 max-w-xl text-ink/60">
              Agar aap ko koi aisi offer maloom hai jo yahan nahi, ya koi deal ghalat lagti hai, to
              hamein batayein — hum bank ki website se check kar ke theek karein ge.
            </p>
            <Link
              href="/contact#ghalti-report"
              className="mt-5 inline-flex rounded-full bg-pine px-7 py-3.5 font-bold text-cream transition hover:bg-emerald"
            >
              Ghalti report karein
            </Link>
          </div>
        </section>
        <FaqSection faqs={[
          { q: `${city.name} mein sab se zyada card discount kahan hai?`, a: list[0] ? `Is waqt ${city.name} ki listed deals mein sab se zyada discount ${list[0].discount}% hai — ${list[0].merchant.name} par, ${list[0].bank.name} ${list[0].card.name} se. Cap aur din deal par likhay hain.` : `${city.name} ki deals jald aa rahi hain.` },
          { q: `${city.name} mein kul kitni deals listed hain?`, a: `${city.name} ke liye ${list.length} deals listed hain — jin mein woh jaghein bhi shamil hain jo pure Pakistan mein hain. Ginati asal hai, barhai nahi gayi.` },
          { q: "Restaurant par card discount kaise lein?", a: "Bill se pehle counter par discount ka zikr karein aur wohi bank card se pay karein jis par offer hai. Cap, din aur expiry deal par likhi hoti hai; aakhri discount bank aur merchant confirm karte hain." },
        ]} heading={`${city.name} — aam sawal`} />
        <RelatedLinks heading="Doosray sheher aur categories" links={[
          ...cities.filter((c) => c.slug !== city.slug).slice(0, 10).map((c) => ({ label: `Card discounts in ${c.name}`, href: `/cities/${c.slug}` })),
          ...categories.map((c) => ({ label: `${c.name} deals`, href: `/categories/${c.slug}` })),
        ]} />
      </main>
      <SiteFooter />
    </>
  );
}
