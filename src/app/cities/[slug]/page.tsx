import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbLd, itemListLd } from "@/lib/seo";
import { AnswerBlock, FaqSection, JsonLd, RelatedLinks } from "@/components/Seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import OfferGrid from "@/components/OfferGrid";
import Reveal from "@/components/Reveal";
import { PageHero, SiteFooter, SiteHeader } from "@/components/SiteChrome";
import {
  categories,
  cities,
  cityBySlug,
  nationwideOffers,
  offersInCity,
} from "@/lib/data";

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
  const local = offersInCity(slug);
  const nationwide = nationwideOffers();
  return pageMetadata({
    title:
      local.length > 0
        ? `Card Discounts in ${city.name} (Dec 2026): ${local.length} Deals | BachatCard.pk`
        : `Card Discounts in ${city.name} — Pura Pakistan Deals | BachatCard.pk`,
    description: `${city.name} mein bank card discounts — ${local.length} deals is sheher ki jaghon par, aur ${nationwide.length} deals jo pure Pakistan mein milti hain (alag ginati, barhai nahi gayi). Har deal par discount, cap, din aur last-checked date saaf likhi hui.`,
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

  const local = offersInCity(slug);
  const nationwide = nationwideOffers();
  const byCategory = categories
    .map((c) => ({ category: c, offers: local.filter((o) => o.category.slug === c.slug) }))
    .filter((g) => g.offers.length);
  const bestLocal = local[0];
  const bestNationwide = nationwide[0];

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
          intro={
            local.length > 0
              ? `${city.name} ki jaghon par ${local.length} deals listed hain. Is ke ilawa ${nationwide.length} deals aisi hain jo pure Pakistan mein milti hain — woh neeche alag section mein hain, ginati mila kar barhai nahi gayi.`
              : `${city.name} ki apni jaghon par abhi koi deal listed nahi hai — hum ginati barha kar nahi dikhate. Lekin ${nationwide.length} deals pure Pakistan mein milti hain, woh neeche listed hain aur ${city.name} mein bhi istemal ho sakti hain.`
          }
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Cities", href: "/cities" },
            { label: city.name },
          ]}
        />

        <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Cities", path: "/cities" }, { name: city.name, path: `/cities/${city.slug}` }])} />
        <JsonLd data={itemListLd(`Bank card discounts in ${city.name}`, local.map((o) => ({ name: `${o.merchant.name} — ${o.discount}% off (${o.bank.short})`, path: `/merchants/${o.merchant.slug}` })))} />
        <AnswerBlock>
          <strong>Seedha jawab:</strong>{" "}
          {local.length > 0 ? (
            <>
              {city.name} ki jaghon par is waqt <strong>{local.length} bank card deals</strong> listed hain
              {bestLocal ? <> — sab se zyada <strong>{bestLocal.discount}% off</strong> {bestLocal.merchant.name} par ({bestLocal.bank.name} {bestLocal.card.name})</> : null}.
              Is ke ilawa <strong>{nationwide.length} deals pure Pakistan mein</strong> milti hain, jo {city.name} mein bhi
              chalti hain — dono ginatiyan alag alag hain, mila kar barhai nahi gayi.
            </>
          ) : (
            <>
              {city.name} ki apni jaghon par abhi koi deal listed nahi hai. Lekin{" "}
              <strong>{nationwide.length} deals pure Pakistan mein</strong> milti hain
              {bestNationwide ? <> — sab se zyada <strong>{bestNationwide.discount}% off</strong> {bestNationwide.merchant.name} par ({bestNationwide.bank.name} {bestNationwide.card.name})</> : null},
              aur ye {city.name} mein bhi istemal ho sakti hain.
            </>
          )}{" "}
          Har deal cap, valid din aur last-checked date ke saath hai.
        </AnswerBlock>
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <p data-reveal className="mb-10 rounded-2xl bg-mint px-4 py-3.5 text-sm font-medium leading-relaxed text-ink/70">
            Kisi jagah ka <strong className="text-ink">branch address, timing aur map</strong> dekhna
            ho to deal par jagah ke naam par click karein — merchant page par branch maloomat aur
            map link milta hai. Jahan official timing nahi mili wahan saaf likha hota hai ke timing
            merchant se confirm karein.
          </p>
          {byCategory.length ? (
            byCategory.map(({ category, offers }) => (
              <div key={category.slug} className="mb-14">
                <div data-reveal className="mb-6 flex flex-wrap items-end justify-between gap-3">
                  <h2 className="font-display text-3xl font-black tracking-tight text-ink">
                    {city.name} mein {category.name}{" "}
                    <span className="text-lg font-bold text-ink/70">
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
                <OfferGrid offerIds={offers.map((o) => o.id)} initial={6} />
              </div>
            ))
          ) : (
            <div className="mb-14 rounded-3xl border border-dashed border-sage bg-paper px-6 py-12 text-center">
              <p className="font-display text-2xl font-bold text-ink">
                {city.name} ki apni jaghon par abhi deal listed nahi
              </p>
              <p className="mx-auto mt-2 max-w-md text-ink/70">
                Hum doosre sheher ki ginati yahan nahi lagate. Neeche woh deals hain jo pure
                Pakistan mein milti hain — ye {city.name} mein bhi chalti hain.
              </p>
            </div>
          )}

          {/* Pura Pakistan wali deals — alag ginati, alag section */}
          <div className="mb-14">
            <div data-reveal className="mb-6">
              <h2 className="font-display text-3xl font-black tracking-tight text-ink">
                Pura Pakistan mein milne wali deals{" "}
                <span className="text-lg font-bold text-ink/70">— {nationwide.length} deals</span>
              </h2>
              <p className="mt-2 max-w-3xl leading-relaxed text-ink/70">
                Ye jaghein pure mulk mein hain (ya online hain), is liye ye deals {city.name} mein
                bhi milti hain. Inhein {city.name} ki apni ginati mein shamil nahi kiya gaya —
                dono numbers alag alag sachay hain.
              </p>
            </div>
            <OfferGrid offerIds={nationwide.map((o) => o.id)} initial={12} />
          </div>

          <div
            data-reveal
            className="rounded-3xl border border-sage bg-mint/60 px-6 py-8 text-center"
          >
            <p className="font-display text-2xl font-bold text-ink">
              {city.name} mein koi deal miss ho rahi hai?
            </p>
            <p className="mx-auto mt-2 max-w-xl text-ink/70">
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
          { q: `${city.name} mein sab se zyada card discount kahan hai?`, a: bestLocal ? `${city.name} ki apni jaghon par sab se zyada discount ${bestLocal.discount}% hai — ${bestLocal.merchant.name} par, ${bestLocal.bank.name} ${bestLocal.card.name} se. Pura Pakistan wali deals mein sab se zyada ${bestNationwide?.discount}% off hai (${bestNationwide?.merchant.name}). Cap aur din har deal par likhay hain.` : `${city.name} ki apni jaghon par abhi deal listed nahi, lekin pura Pakistan wali ${nationwide.length} deals yahan bhi chalti hain — sab se zyada ${bestNationwide?.discount}% off ${bestNationwide?.merchant.name} par (${bestNationwide?.bank.name} ${bestNationwide?.card.name}).` },
          { q: `${city.name} mein kul kitni deals listed hain?`, a: `${city.name} ki jaghon par ${local.length} deals hain. Is ke ilawa ${nationwide.length} deals pure Pakistan mein milti hain jo yahan bhi istemal ho sakti hain. Dono ginatiyan alag hain — hum mila kar number nahi barhate.` },
          { q: "Restaurant par card discount kaise lein?", a: "Bill se pehle counter par discount ka zikr karein aur wohi bank card se pay karein jis par offer hai. Cap, din aur expiry deal par likhi hoti hai; aakhri discount bank aur merchant confirm karte hain." },
        ]} heading={`${city.name} — aam sawal`} />
        <RelatedLinks heading="Doosray sheher aur categories" links={[
          ...cities.filter((c) => c.slug !== city.slug && offersInCity(c.slug).length > 0).slice(0, 10).map((c) => ({ label: `Card discounts in ${c.name}`, href: `/cities/${c.slug}` })),
          ...categories.map((c) => ({ label: `${c.name} deals`, href: `/categories/${c.slug}` })),
        ]} />
      </main>
      <SiteFooter />
    </>
  );
}
