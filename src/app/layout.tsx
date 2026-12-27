import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { PrefsProvider } from "@/lib/prefs";
import FeedbackPopup from "@/components/FeedbackPopup";
import BrowserAlertsWatcher from "@/components/BrowserAlertsWatcher";
import { JsonLd } from "@/components/Seo";
import { OG_IMAGE, organizationLd, websiteLd } from "@/lib/seo";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bachatcard.pk"),
  title: {
    default: "BachatCard.pk — Bank Card Discounts in Pakistan | Har Card Par Bachat",
    template: "%s",
  },
  description:
    "Pakistan ke 25 banks aur wallets ke card discounts aik hi jagah — 1350 restaurants, shops aur jaghon par, 26 cities mein. Apne cards select karein, har deal ki cap aur last-checked date saaf likhi hui, aur bill par sab se zyada bachat wala card foran pata karein. 100% free, koi card number nahi.",
  keywords: [
    "bank card discounts Pakistan",
    "card discounts Pakistan",
    "HBL card discount",
    "Meezan card offers",
    "restaurant discounts Karachi Lahore Islamabad",
    "best card for discounts Pakistan",
  ],
  alternates: { canonical: "https://bachatcard.pk" },
  openGraph: {
    title: "BachatCard.pk — Bank Card Discounts in Pakistan | Har Card Par Bachat",
    description:
      "25 banks aur wallets, 1350 jaghein, 26 cities, 2494 verified deals. Har bank card deal cap aur last-checked date ke saath — free, bina card number diye.",
    url: "https://bachatcard.pk",
    type: "website",
    locale: "en_PK",
    siteName: "BachatCard.pk",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "BachatCard.pk — Har card par bachat, aik hi jagah" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "BachatCard.pk — Bank Card Discounts in Pakistan",
    description:
      "2494 verified bank card deals — 25 banks aur wallets, 1350 jaghein, 26 cities. Cap aur last-checked date har deal par.",
    images: [OG_IMAGE],
  },
  robots: { index: true, follow: true },
  referrer: "strict-origin-when-cross-origin",
};

/**
 * Content-Security-Policy (meta tag) — GitHub Pages custom headers nahi
 * deta, is liye jo hifazat meta se ho sakti hai wo yahan hai. Server
 * hosting par yehi policy next.config.ts ke headers() se bhi aati hai,
 * wahan frame-ancestors/HSTS waghera bhi shamil hain (meta mein ye
 * directives kaam nahi kartein — README ke Security hisay mein tafseel).
 * 'unsafe-inline' script/style ke liye zaroori hai (Next.js ke inline
 * hydration scripts aur GSAP ke inline styles); is ke bawajood CSP
 * bahar ke scripts, objects aur form-hijacking ko rokta hai.
 */
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "worker-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable} h-full antialiased`}>
      <head>
        <meta httpEquiv="Content-Security-Policy" content={CSP} />
      </head>
      <body className="min-h-full flex flex-col bg-cream text-ink">
        <JsonLd data={organizationLd} />
        <JsonLd data={websiteLd} />
        <PrefsProvider>
          {children}
          <FeedbackPopup />
          <BrowserAlertsWatcher />
        </PrefsProvider>
      </body>
    </html>
  );
}
