import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { PrefsProvider } from "@/lib/prefs";
import FeedbackPopup from "@/components/FeedbackPopup";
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
    "Pakistan ke 25 banks aur wallets ke card discounts aik hi jagah — 474 restaurants, shops aur jaghon par, 20 cities mein. Apne cards select karein, har deal ki cap aur last-checked date saaf likhi hui, aur bill par sab se zyada bachat wala card foran pata karein. 100% free, koi card number nahi.",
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
      "25 banks aur wallets, 474 jaghein, 20 cities, 797 verified deals. Har bank card deal cap aur last-checked date ke saath — free, bina card number diye.",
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
      "797 verified bank card deals — 25 banks aur wallets, 474 jaghein, 20 cities. Cap aur last-checked date har deal par.",
    images: [OG_IMAGE],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-cream text-ink">
        <JsonLd data={organizationLd} />
        <JsonLd data={websiteLd} />
        <PrefsProvider>
          {children}
          <FeedbackPopup />
        </PrefsProvider>
      </body>
    </html>
  );
}
