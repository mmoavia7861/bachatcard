import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import OrderFlow from "@/components/order/OrderFlow";
import type { OrderOffer } from "@/components/order/bestOffer";
import Reveal from "@/components/Reveal";
import { PageHero, SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { merchantBySlug, offersByMerchant } from "@/lib/data";
import { MENU_NOTE, hasMenu, menuFor, menus } from "@/lib/menus";

export function generateStaticParams() {
  return Object.keys(menus).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const merchant = merchantBySlug(slug);
  if (!merchant || !hasMenu(slug)) return { title: "Order nahi mila | BachatCard.pk" };
  const best = offersByMerchant(slug)[0];
  return pageMetadata({
    title: `${merchant.name} se Order Karein${best ? ` — ${best.discount}% Tak Card Discount` : ""} | BachatCard.pk`,
    description: `${merchant.name} ka sample menu dekhein, cart banayein aur apne bank card ki bachat total mein saaf dekhein. ${MENU_NOTE}`,
    path: `/order/${slug}`,
  });
}

export default async function OrderPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const merchant = merchantBySlug(slug);
  const menu = menuFor(slug);
  if (!merchant || !menu) notFound();

  const offers: OrderOffer[] = offersByMerchant(slug).map((o) => ({
    id: o.id,
    cardSlug: o.cardSlug,
    discount: o.discount,
    cap: o.cap,
    days: o.days,
    expiry: o.expiry,
    bankName: o.bank.name,
    cardName: o.card.name,
  }));

  return (
    <>
      <SiteHeader />
      <Reveal />
      <main className="flex-1">
        <PageHero
          kicker="Order karein"
          title={
            <>
              {merchant.name} se <em className="italic text-gold">order</em> karein
            </>
          }
          intro="Menu se apni pasand chunein — aap ke card ki bachat total mein saaf nazar aaye gi. Ye order request hai; restaurant se confirmation ke baad hi pakka hoga."
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Deals", href: "/deals" },
            { label: merchant.name, href: `/merchants/${merchant.slug}` },
            { label: "Order" },
          ]}
        />

        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <Link
            href={`/merchants/${merchant.slug}`}
            className="mb-6 inline-flex min-h-11 items-center gap-1.5 py-2 font-bold text-emerald transition hover:underline"
          >
            <ArrowLeft size={17} aria-hidden="true" />
            {merchant.name} ki saari card deals
          </Link>
          <OrderFlow
            merchantSlug={merchant.slug}
            merchantName={merchant.name}
            menu={menu}
            menuNote={MENU_NOTE}
            offers={offers}
          />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
