import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbLd, itemListLd } from "@/lib/seo";
import { AnswerBlock, FaqSection, JsonLd, RelatedLinks } from "@/components/Seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BadgeCheck, Calculator, CalendarClock, Crown, MapPin, ShoppingBasket } from "lucide-react";
import MyBestCardBanner from "@/components/order/MyBestCardBanner";
import OfferGrid from "@/components/OfferGrid";
import MerchantAvatar from "@/components/MerchantAvatar";
import ReportButton from "@/components/ReportButton";
import Reveal from "@/components/Reveal";
import { hasMenu } from "@/lib/menus";
import { PageHero, SiteFooter, SiteHeader } from "@/components/SiteChrome";
import {
  categoryBySlug,
  cityBySlug,
  formatDate,
  formatRs,
  merchantBySlug,
  merchantIntro,
  merchants,
  offersByMerchant,
} from "@/lib/data";

export function generateStaticParams() {
  return merchants.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const merchant = merchantBySlug(slug);
  if (!merchant) return { title: "Jagah nahi mili | BachatCard.pk" };
  const list = offersByMerchant(slug);
  const best = list[0];
  return pageMetadata({
    title: `${merchant.name} Discount — ${list.length} Offers${best ? `, ${best.discount}% Tak Off` : ""} | BachatCard.pk`,
    description: merchantIntro(merchant).slice(0, 158),
    keywords: [
      `${merchant.name} discount`,
      `${merchant.name} card offer`,
      `which card ${merchant.name}`,
    ],
    path: `/merchants/${slug}`,
  });
}

export default async function MerchantPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const merchant = merchantBySlug(slug);
  if (!merchant) notFound();

  const list = offersByMerchant(slug);
  const best = list[0];
  const category = categoryBySlug(merchant.categorySlug)!;
  const cityNames = merchant.cities.includes("*")
    ? ["Pura Pakistan"]
    : merchant.cities.map((s) => cityBySlug(s)?.name ?? s);

  const merchantFaqs = best
    ? [
        {
          q: `${merchant.name} par sab se zyada discount konsay card par hai?`,
          a: `Is waqt ${merchant.name} par sab se zyada discount ${best.bank.name} ke ${best.card.name} par hai — ${best.discount}% off${best.cap ? `, cap ${formatRs(best.cap)}` : ", cap bank se confirm karein"}, ${best.days}. ${best.expiry ? `Offer ${formatDate(best.expiry)} tak hai.` : "Expiry bank ne nahi di — bank se confirm karein."}`,
        },
        {
          q: `${merchant.name} par kul kitni bank deals hain?`,
          a: `BachatCard par ${merchant.name} ki ${list.length} bank card deals listed hain, sab se zyada discount wali sab se oopar. Har deal par cap, valid din aur last-checked date likhi hoti hai.`,
        },
        {
          q: `${merchant.name} par card discount kaise milega?`,
          a: `Bill pay karte waqt wohi bank card istemal karein jis par offer hai, aur counter par discount ka zikr pehle kar dein. Cap aur din ki shart deal par likhi hoti hai — aakhri discount bank aur merchant hi confirm karte hain.`,
        },
        {
          q: `Kya ${merchant.name} ki deals verified hain?`,
          a: `Har deal bank ki official website se li gayi hai aur last-checked date deal par likhi hai. Banks offers badal sakte hain, is liye istemal se pehle confirm kar lena behtar hai. Ghalti nazar aaye to isi page se report kar dein.`,
        },
      ]
    : [];

  return (
    <>
      <SiteHeader />
      <Reveal />
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Deals", path: "/deals" }, { name: category.name, path: `/categories/${category.slug}` }, { name: merchant.name, path: `/merchants/${merchant.slug}` }])} />
      <main className="flex-1">
        <PageHero
          kicker={category.name}
          title={
            <>
              {merchant.name} par <em className="italic text-gold pr-[0.14em]">konsa card</em>{" "}best hai?
            </>
          }
          intro={merchantIntro(merchant)}
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Deals", href: "/deals" },
            { label: category.name, href: `/categories/${category.slug}` },
            { label: merchant.name },
          ]}
        />

                {best && (
          <AnswerBlock>
            <strong>Seedha jawab:</strong> {merchant.name} par is waqt sab se zyada discount{" "}
            <strong>{best.bank.name} {best.card.name}</strong> par hai — <strong>{best.discount}% off</strong>
            {best.cap ? <>, cap {formatRs(best.cap)}</> : <>, cap bank se confirm karein</>}, din: {best.days}
            {best.expiry ? <>, expiry {formatDate(best.expiry)}</> : <>, expiry bank ne nahi di — bank se confirm karein</>}.
            Kul {list.length} bank offers listed hain ({cityNames.join(", ")}), sab banks ki official websites se
            check ki gayi — har deal par last-checked date likhi hai.
          </AnswerBlock>
        )}
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div data-reveal className="flex flex-wrap items-center gap-4">
            <MerchantAvatar slug={merchant.slug} name={merchant.name} tone={category.tone} size="lg" />
            <p className="flex flex-wrap items-center gap-2 text-sm font-semibold text-ink/70">
              <MapPin size={16} className="text-gold-deep" aria-hidden="true" />
              {cityNames.join(" • ")}
              <span className="rounded-full bg-mint px-3 py-1 text-[12px] font-black uppercase tracking-wide text-emerald">
                {category.name}
              </span>
            </p>
          </div>

          {best && (
            <div
              data-reveal
              className="grain relative mt-8 overflow-hidden rounded-[32px] bg-pine px-6 py-10 text-cream sm:px-10"
            >
              <p className="flex items-center gap-2 text-[12px] font-black uppercase tracking-[0.22em] text-gold">
                <Crown size={16} aria-hidden="true" /> Sab se best card is waqt
              </p>
              <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
                <div>
                  <p className="font-display text-4xl font-black leading-tight sm:text-5xl">
                    {best.discount}% OFF
                    <span className="ml-3 align-middle font-display text-2xl font-bold text-cream/80">
                      {best.bank.name} {best.card.name}
                    </span>
                  </p>
                  <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-cream/70">
                    <span>Cap: <strong className="text-cream">{best.cap ? formatRs(best.cap) : "Bank se confirm karein"}</strong></span>
                    <span>Din: <strong className="text-cream">{best.days}</strong></span>
                    <span>Expiry: <strong className="text-gold">{best.expiry ? formatDate(best.expiry) : "Bank se confirm karein"}</strong></span>
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  {hasMenu(slug) && (
                    <Link
                      href={`/order/${slug}`}
                      className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 font-black text-[#3a2a00] shadow-lg shadow-gold/25 transition hover:bg-[#ffc61a]"
                    >
                      <ShoppingBasket size={18} aria-hidden="true" />
                      Order karein
                    </Link>
                  )}
                  <Link
                    href={`/bill-calculator?merchant=${slug}`}
                    className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 font-black text-[#3a2a00] shadow-lg shadow-gold/25 transition hover:bg-[#ffc61a]"
                  >
                    <Calculator size={18} aria-hidden="true" />
                    Bill calculate karein
                  </Link>
                  <Link
                    href={`/banks/${best.bank.slug}`}
                    className="rounded-full border-2 border-cream/40 px-7 py-3.5 font-black text-cream transition hover:border-gold hover:text-gold"
                  >
                    {best.bank.short} ki saari deals
                  </Link>
                </div>
              </div>
              <p className="mt-5 flex items-center gap-1.5 text-[13px] font-semibold text-cream/55">
                <BadgeCheck size={15} className="text-gold" aria-hidden="true" />
                {best.note}
                <span className="inline-flex items-center gap-1">
                  <CalendarClock size={14} aria-hidden="true" /> {formatDate(best.lastChecked)}
                </span>
              </p>
            </div>
          )}

          <MyBestCardBanner
            merchantName={merchant.name}
            offers={list.map((o) => ({
              id: o.id,
              cardSlug: o.cardSlug,
              discount: o.discount,
              cap: o.cap,
              days: o.days,
              expiry: o.expiry,
              bankName: o.bank.name,
              cardName: o.card.name,
            }))}
          />

          {!best && hasMenu(slug) && (
            <div className="mt-6 flex flex-wrap items-center gap-4 rounded-3xl bg-pine px-6 py-6 text-cream sm:px-8">
              <p className="min-w-0 flex-1 font-display text-2xl font-black">
                {merchant.name} se order karein
              </p>
              <Link
                href={`/order/${slug}`}
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gold px-7 py-3.5 font-black text-[#3a2a00] transition hover:bg-[#ffc61a]"
              >
                <ShoppingBasket size={18} aria-hidden="true" />
                Order karein
              </Link>
            </div>
          )}

          <h2 data-reveal className="mb-6 mt-14 font-display text-3xl font-black tracking-tight text-ink">
            {merchant.name} ki saari card offers{" "}
            <span className="text-lg font-bold text-ink/70">
              — {list.length} {list.length === 1 ? "offer" : "offers"}, best pehle
            </span>
          </h2>
          <OfferGrid offerIds={list.map((o) => o.id)} />

          <div data-reveal className="mt-14 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-sage bg-paper p-7">
              <h3 className="font-display text-2xl font-bold text-ink">Discount kaise milega?</h3>
              <ol className="mt-3 list-decimal space-y-2 pl-5 leading-relaxed text-ink/65">
                <li>Counter par pehle bata dein ke aap bank card se pay karein ge.</li>
                <li>Bill par discount lagna check karein — cap aur din ki shart yaad rakhein.</li>
                <li>Usi card se pay karein jis par offer hai; cash par discount nahi milta.</li>
              </ol>
              <Link
                href="/guides/restaurant-card-discount-guide"
                className="mt-4 inline-block font-bold text-emerald transition hover:underline"
              >
                Mukammal guide parhein →
              </Link>
            </div>
            <div className="rounded-3xl border border-sage bg-mint/60 p-7">
              <h3 className="font-display text-2xl font-bold text-ink">Koi deal ghalat lagi?</h3>
              <p className="mt-3 leading-relaxed text-ink/65">
                Offers banks badal sakte hain. Agar counter par discount na mile ya yahan koi maloomat
                purani lage, to hamein batayein — hum bank ki website se dobara check karein ge.
              </p>
              <div className="mt-4">
                <ReportButton merchantSlug={merchant.slug} merchantName={merchant.name} />
              </div>
            </div>
          </div>
        </section>
        <FaqSection faqs={merchantFaqs} heading={`${merchant.name} — aam sawal`} />
        <RelatedLinks heading="Mutaliqa jaghein aur banks" links={[
          ...merchants.filter((m) => m.categorySlug === merchant.categorySlug && m.slug !== merchant.slug).slice(0, 8).map((m) => ({ label: `${m.name} discount`, href: `/merchants/${m.slug}` })),
          ...[...new Map(list.map((o) => [o.bank.slug, o.bank])).values()].map((b) => ({ label: `${b.name} card discounts`, href: `/banks/${b.slug}` })),
          { label: `${category.name} ki saari deals`, href: `/categories/${category.slug}` },
        ]} />
      </main>
      <SiteFooter />
    </>
  );
}
