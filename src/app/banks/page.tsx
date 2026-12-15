import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { FaqSection } from "@/components/Seo";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { PageHero, SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { banks, offersByBank } from "@/lib/data";

export const metadata: Metadata = pageMetadata({
  title: "Bank Card Discounts by Bank — 25 Banks in Pakistan | BachatCard.pk",
  description:
    "HBL, Meezan, Bank Alfalah, UBL, MCB aur baaki banks ki card deals aik jagah. Apna bank chunein aur us ki saari discounts cap aur din ke saath dekhein.",
  keywords: ["bank card discounts by bank", "HBL card discounts", "Meezan card offers", "Alfalah card deals"],
  path: "/banks",
});

export default function BanksPage() {
  return (
    <>
      <SiteHeader />
      <Reveal />
      <main className="flex-1">
        <PageHero
          kicker="Banks"
          title={
            <>
              Apne bank ki deals <em className="italic text-gold">dekhein</em>
            </>
          }
          intro="25 banks aur wallets ki verified deals listed hain. Har bank ka apna page hai jahan us ki saari listed deals, cards aur best offers aik saath milte hain."
          crumbs={[{ label: "Home", href: "/" }, { label: "Banks" }]}
        />
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div data-reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[...banks].sort((a, b) => offersByBank(b.slug).length - offersByBank(a.slug).length).map((b) => {
              const list = offersByBank(b.slug);
              const best = list[0];
              return (
                <Link
                  key={b.slug}
                  href={`/banks/${b.slug}`}
                  className="group rounded-3xl border border-sage bg-paper p-6 transition duration-300 hover:-translate-y-1 hover:border-emerald hover:shadow-[0_20px_40px_-20px_rgba(6,63,39,0.35)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="font-display text-2xl font-black text-ink group-hover:text-emerald">
                      {b.name}
                    </h2>
                    <ArrowUpRight
                      size={20}
                      className="shrink-0 text-gold-deep transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-1 text-[12px] font-black uppercase tracking-[0.16em] text-gold-deep">
                    {b.type}
                  </p>
                  <p className="mt-3 line-clamp-2 text-[15px] leading-relaxed text-ink/70">{b.blurb}</p>
                  <p className="mt-4 flex flex-wrap gap-2 text-[13px] font-bold">
                    <span className="rounded-full bg-mint px-3 py-1 text-emerald">
                      {list.length} deals listed
                    </span>
                    {best && (
                      <span className="rounded-full bg-gold px-3 py-1 text-[#3a2a00]">
                        {best.discount}% tak off
                      </span>
                    )}
                  </p>
                </Link>
              );
            })}
          </div>
        </section>
        <FaqSection faqs={[
          { q: "Pakistan mein kin banks ke card discounts listed hain?", a: "25 banks aur wallets: HBL, Meezan, Bank Alfalah, UBL, MCB, Askari, Faysal, Allied, Bank AL Habib, JS Bank, Easypaisa, JazzCash, NayaPay, SadaPay aur baaki. Har bank ke page par us ki asal listed deals cap aur last-checked date ke saath hain." },
          { q: "Sab se zyada deals kis bank ki hain?", a: "Har bank ke naam ke saath us ki listed deals ki asal ginati likhi hai. Ginati barhai nahi jati — jis bank ki deals kam hain, utni hi dikhti hain." },
        ]} />
      </main>
      <SiteFooter />
    </>
  );
}
