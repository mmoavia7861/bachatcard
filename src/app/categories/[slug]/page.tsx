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
  categoryBySlug,
  merchants,
  offersByCategory,
} from "@/lib/data";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = categoryBySlug(slug);
  if (!category) return { title: "Category nahi mili | BachatCard.pk" };
  const list = offersByCategory(slug);
  const best = list[0];
  return pageMetadata({
    title: `${category.name} Card Discounts in Pakistan${best ? ` — ${best.discount}% Tak Off` : ""} | BachatCard.pk`,
    description: `${category.blurb} Har deal par discount, cap, din aur last-checked date saaf likhi hui — 25 banks aur wallets, 26 cities.`,
    keywords: [`${category.name} discounts Pakistan`, `card offers ${category.name.toLowerCase()}`],
    path: `/categories/${slug}`,
  });
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = categoryBySlug(slug);
  if (!category) notFound();

  const list = offersByCategory(slug);
  const places = merchants.filter((m) => m.categorySlug === slug);
  const others = categories.filter((c) => c.slug !== slug);

  return (
    <>
      <SiteHeader />
      <Reveal />
      <main className="flex-1">
        <PageHero
          kicker={category.urdu}
          title={
            <>
              {category.name} par card <em className="italic text-gold">discounts</em>
            </>
          }
          intro={`${category.blurb} Is waqt ${list.length} deals listed hain, sab se zyada discount wali sab se oopar.`}
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Deals", href: "/deals" },
            { label: category.name },
          ]}
        />

                <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Deals", path: "/deals" }, { name: category.name, path: `/categories/${category.slug}` }])} />
        <JsonLd data={itemListLd(`${category.name} card discounts in Pakistan`, list.map((o) => ({ name: `${o.merchant.name} — ${o.discount}% off (${o.bank.short})`, path: `/merchants/${o.merchant.slug}` })))} />
        <AnswerBlock>
          <strong>Seedha jawab:</strong> {category.name} mein is waqt <strong>{list.length} verified deals</strong> aur{" "}
          <strong>{places.length} jaghein</strong> listed hain
          {list[0] ? <> — sab se zyada <strong>{list[0].discount}% off</strong> {list[0].merchant.name} par ({list[0].bank.name} {list[0].card.name})</> : null}.
          Har deal cap, din aur last-checked date ke saath hai.
        </AnswerBlock>
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div data-reveal className="mb-8 flex flex-wrap gap-2" aria-label="Categories">
            <Link
              href="/deals"
              className="rounded-full border border-sage bg-paper px-4 py-2.5 text-sm font-semibold text-ink/70 transition hover:border-emerald hover:text-emerald"
            >
              Sab Deals
            </Link>
            {categories.map((c) => (
              <Link
                key={c.slug}
                href={`/categories/${c.slug}`}
                aria-current={c.slug === slug ? "page" : undefined}
                className={
                  c.slug === slug
                    ? "rounded-full bg-pine px-4 py-2.5 text-sm font-bold text-cream"
                    : "rounded-full border border-sage bg-paper px-4 py-2.5 text-sm font-semibold text-ink/70 transition hover:border-emerald hover:text-emerald"
                }
              >
                {c.name}
              </Link>
            ))}
          </div>

          <OfferGrid offerIds={list.map((o) => o.id)} headingLevel={2} />

          <h2 data-reveal className="mb-5 mt-16 font-display text-3xl font-black tracking-tight text-ink">
            {category.name} ki jaghein
          </h2>
          <ul data-reveal className="flex flex-wrap gap-2.5">
            {places.map((m) => (
              <li key={m.slug}>
                <Link
                  href={`/merchants/${m.slug}`}
                  className="inline-block rounded-full border border-sage bg-paper px-4 py-2.5 font-semibold text-ink/75 transition hover:border-emerald hover:text-emerald"
                >
                  {m.name}
                </Link>
              </li>
            ))}
          </ul>

          <h2 data-reveal className="mb-5 mt-14 font-display text-3xl font-black tracking-tight text-ink">
            Doosri categories
          </h2>
          <ul data-reveal className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/categories/${c.slug}`}
                  className="block rounded-2xl border border-sage bg-paper px-5 py-4 transition hover:-translate-y-0.5 hover:border-emerald"
                >
                  <span className="font-display text-lg font-bold text-ink">{c.name}</span>
                  <span className="mt-0.5 block text-sm text-ink/70">
                    {offersByCategory(c.slug).length} deals listed
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <FaqSection faqs={[
          { q: `${category.name} par sab se zyada card discount kitna hai?`, a: list[0] ? `Is waqt ${category.name} ki listed deals mein sab se zyada discount ${list[0].discount}% hai — ${list[0].merchant.name} par, ${list[0].bank.name} ${list[0].card.name} se${list[0].cap ? `, cap Rs. ${list[0].cap.toLocaleString("en-PK")}` : ""}.` : "Abhi deals listed nahi." },
          { q: `${category.name} ki kul kitni deals hain?`, a: `${category.name} mein ${list.length} deals aur ${places.length} jaghein listed hain — 25 banks aur wallets, 26 cities. Har deal bank ki official website se check ki gayi hai.` },
        ]} heading={`${category.name} — aam sawal`} />
        <RelatedLinks heading={`${category.name} ki mashhoor jaghein`} links={places.slice(0, 12).map((m) => ({ label: `${m.name} discount`, href: `/merchants/${m.slug}` }))} />
      </main>
      <SiteFooter />
    </>
  );
}
