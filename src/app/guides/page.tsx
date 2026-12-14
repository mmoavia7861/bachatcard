import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { FaqSection } from "@/components/Seo";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import Reveal from "@/components/Reveal";
import { PageHero, SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { guides } from "@/lib/guides";

export const metadata: Metadata = pageMetadata({
  title: "Guides — Card Discounts Samjhein Roman Urdu Mein | BachatCard.pk",
  description:
    "Bank card discounts par Roman Urdu guides — best discount apps, konsa card sab se zyada bachat deta hai, aur restaurant par discount lene ka sahi tareeqa.",
  keywords: ["discount guide Pakistan", "bank card guide Roman Urdu", "best discount apps Pakistan"],
  path: "/guides",
});

export default function GuidesPage() {
  return (
    <>
      <SiteHeader />
      <Reveal />
      <main className="flex-1">
        <PageHero
          kicker="Guides"
          title={
            <>
              Bachat ki baatein, <em className="italic text-gold">asaan Urdu</em> mein
            </>
          }
          intro="Discount ki duniya ke sawalon ke seedhay jawab — bina angrezi jargon ke, sachay numbers ke saath."
          crumbs={[{ label: "Home", href: "/" }, { label: "Guides" }]}
        />
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div data-reveal className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {guides.map((g, i) => (
              <Link
                key={g.slug}
                href={`/guides/${g.slug}`}
                className="group flex flex-col rounded-[28px] border border-sage bg-paper p-7 transition duration-300 hover:-translate-y-1 hover:border-emerald hover:shadow-[0_24px_44px_-20px_rgba(6,63,39,0.35)]"
              >
                <p className="flex items-center gap-3 text-[12px] font-black uppercase tracking-[0.2em] text-gold-deep">
                  <span className="font-display text-base italic text-emerald">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="h-px w-8 bg-gold" aria-hidden="true" />
                  {g.kicker}
                </p>
                <h2 className="mt-4 font-display text-[26px] font-black leading-tight text-ink group-hover:text-emerald">
                  {g.title}
                </h2>
                <p className="mt-3 flex-1 leading-relaxed text-ink/60">{g.description}</p>
                <p className="mt-5 flex items-center justify-between text-sm font-bold">
                  <span className="flex items-center gap-1.5 text-ink/50">
                    <Clock size={15} aria-hidden="true" /> {g.readingTime} • {g.updated}
                  </span>
                  <span className="flex items-center gap-1 text-emerald transition group-hover:gap-2">
                    Parhein <ArrowRight size={16} aria-hidden="true" />
                  </span>
                </p>
              </Link>
            ))}
          </div>
        </section>
        <FaqSection faqs={[
          { q: "Restaurant par card discount kaise lein?", a: "Bill se pehle counter par discount ka zikr karein, wohi bank card se pay karein jis par offer hai, aur cap/din ki shart pehle dekh lein. Mukammal tareeqa hamari Roman Urdu guide mein hai." },
          { q: "Best discount app Pakistan mein konsi hai?", a: "Har app ki taqat alag hai. BachatCard ka farq ye hai: har deal bank ki official website se verified, cap aur last-checked date saaf, numbers sachay aur har jagah aik jaisay, aur content Roman Urdu mein. Guide mein tafseel hai." },
        ]} />
      </main>
      <SiteFooter />
    </>
  );
}
