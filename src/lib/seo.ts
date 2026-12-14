import type { Metadata } from "next";
import { SITE_STATS } from "@/lib/data";

export const SITE_URL = "https://bachatcard.pk";
export const OG_IMAGE = "/og-image.jpg";

/** Keyword-led metadata with canonical + OpenGraph + Twitter, har page ke liye aik jaisa. */
export function pageMetadata(opts: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}): Metadata {
  const url = `${SITE_URL}${opts.path === "/" ? "" : opts.path}`;
  return {
    title: opts.title,
    description: opts.description,
    keywords: opts.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url,
      type: "website",
      locale: "en_PK",
      siteName: "BachatCard.pk",
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "BachatCard.pk — Har card par bachat, aik hi jagah" }],
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description: opts.description,
      images: [OG_IMAGE],
    },
  };
}

export const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "BachatCard.pk",
  url: SITE_URL,
  logo: `${SITE_URL}/og-image.jpg`,
  description: `Pakistan ke ${SITE_STATS.banks} banks aur wallets ke card discounts aik hi jagah — ${SITE_STATS.offers} verified deals, ${SITE_STATS.places} jaghein, ${SITE_STATS.cities} cities (${SITE_STATS.updated} tak). 100% free, koi card number nahi manga jata. BachatCard kisi bank se affiliated nahi hai.`,
  areaServed: "PK",
  knowsLanguage: ["en", "ur"],
};

export const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "BachatCard.pk",
  url: SITE_URL,
  inLanguage: ["en-PK", "ur-PK"],
  potentialAction: {
    "@type": "SearchAction",
    target: { "@type": "EntryPoint", urlTemplate: `${SITE_URL}/deals?q={search_term_string}` },
    "query-input": "required name=search_term_string",
  },
};

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.path === "/" ? "" : it.path}`,
    })),
  };
}

export function faqLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function itemListLd(name: string, items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.slice(0, 30).map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      url: `${SITE_URL}${it.path}`,
    })),
  };
}
