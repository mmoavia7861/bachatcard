import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Clock } from "lucide-react";
import Reveal from "@/components/Reveal";
import { PageHero, SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { guideBySlug, guides } from "@/lib/guides";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/Seo";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = guideBySlug(slug);
  if (!guide) return { title: "Guide nahi mili | BachatCard.pk" };
  return pageMetadata({
    title: `${guide.title} | BachatCard.pk`,
    description: guide.description,
    path: `/guides/${slug}`,
  });
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = guideBySlug(slug);
  if (!guide) notFound();

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    inLanguage: "ur-PK",
    author: { "@type": "Organization", name: "BachatCard.pk", url: "https://bachatcard.pk" },
    publisher: { "@type": "Organization", name: "BachatCard.pk", url: "https://bachatcard.pk" },
    mainEntityOfPage: `https://bachatcard.pk/guides/${slug}`,
    dateModified: "2026-12-14",
  };
  const others = guides.filter((g) => g.slug !== slug);

  return (
    <>
      <SiteHeader />
      <Reveal />
      <JsonLd data={articleLd} />
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Guides", path: "/guides" }, { name: guide.title, path: `/guides/${slug}` }])} />
      <JsonLd data={faqLd} />
      <main className="flex-1">
        <PageHero
          kicker={guide.kicker}
          title={guide.title}
          intro={guide.intro}
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Guides", href: "/guides" },
            { label: guide.kicker },
          ]}
        />

        <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
          <p data-reveal className="flex items-center gap-2 text-sm font-semibold text-ink/70">
            <Clock size={15} aria-hidden="true" /> {guide.readingTime} parhna • Aakhri update:{" "}
            {guide.updated}
          </p>

          {guide.sections.map((s, i) => (
            <section key={s.heading} data-reveal className="mt-12">
              <h2 className="flex items-baseline gap-3 font-display text-3xl font-black leading-tight tracking-tight text-ink">
                <span className="font-display text-xl italic text-gold-deep">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {s.heading}
              </h2>
              {s.paragraphs.map((p, j) => (
                <p key={j} className="mt-4 text-[17px] leading-[1.85] text-ink/75">
                  {p}
                </p>
              ))}
              {s.bullets && (
                <ul className="mt-5 space-y-2.5 rounded-3xl border border-sage bg-paper p-6">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex gap-3 leading-relaxed text-ink/75">
                      <span className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <section data-reveal className="mt-16">
            <h2 className="font-display text-3xl font-black tracking-tight text-ink">
              Aam sawal
            </h2>
            <div className="mt-5 divide-y divide-sage border-y border-sage">
              {guide.faqs.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl font-bold text-ink marker:hidden">
                    {f.q}
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-sage text-emerald transition group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-ink/65">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <div
            data-reveal
            className="grain relative mt-14 overflow-hidden rounded-[32px] bg-gold px-6 py-10 text-center"
          >
            <h2 className="font-display text-3xl font-black text-[#3a2a00]">
              Ab apni bachat ginain
            </h2>
            <p className="mx-auto mt-2 max-w-md font-medium text-[#3a2a00]/70">
              25 banks aur wallets, 1071 jaghein, 26 cities — har deal cap aur last-checked date ke saath.
            </p>
            <Link
              href="/deals"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-pine px-7 py-3.5 font-bold text-cream transition hover:bg-emerald"
            >
              Deals dekhein <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>

          <h2 data-reveal className="mb-5 mt-16 font-display text-3xl font-black tracking-tight text-ink">
            Aur guides
          </h2>
          <div data-reveal className="grid gap-4 sm:grid-cols-2">
            {others.map((g) => (
              <Link
                key={g.slug}
                href={`/guides/${g.slug}`}
                className="group rounded-3xl border border-sage bg-paper p-6 transition hover:-translate-y-0.5 hover:border-emerald"
              >
                <h3 className="font-display text-xl font-black leading-tight text-ink group-hover:text-emerald">
                  {g.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-ink/70">
                  {g.description}
                </p>
              </Link>
            ))}
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
