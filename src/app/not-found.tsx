import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Nahi Mila (404) | BachatCard.pk",
  description: "Ye page nahi mila — BachatCard.pk par bank card deals dekhein, har card par bachat aik hi jagah.",
  robots: { index: false, follow: true },
};
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="panel-grid relative flex-1 overflow-hidden bg-pine text-cream">
        <div className="relative mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
          <p className="font-display text-[120px] font-black leading-none text-gold sm:text-[160px]">
            404
          </p>
          <h1 className="mt-2 font-display text-4xl font-black tracking-tight sm:text-5xl">
            Ye page <em className="italic text-gold">nahi mila</em>
          </h1>
          <p className="mx-auto mt-4 max-w-md text-lg leading-relaxed text-cream/70">
            Shayad link purana hai ya address ghalat likha gaya. Fikar na karein — deals wahi ki
            wahi hain.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link
              href="/deals"
              className="rounded-full bg-gold px-8 py-4 font-black text-[#3a2a00] transition hover:bg-[#ffc61a]"
            >
              Deals dekhein
            </Link>
            <Link
              href="/"
              className="rounded-full border-2 border-cream/40 px-8 py-4 font-bold text-cream transition hover:border-cream"
            >
              Home par jayein
            </Link>
          </div>
        </div>
        <div className="diamond-strip" aria-hidden="true" />
      </main>
      <SiteFooter />
    </>
  );
}
