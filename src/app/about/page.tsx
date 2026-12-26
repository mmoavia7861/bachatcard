import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { FaqSection } from "@/components/Seo";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { PageHero, SiteFooter, SiteHeader } from "@/components/SiteChrome";

export const metadata: Metadata = pageMetadata({
  title: "Hamare Baare Mein — BachatCard.pk Kya Hai?",
  description:
    "BachatCard.pk Pakistan ke 25 banks aur wallets ki card deals aik jagah jama karta hai — 1335 jaghein, 26 cities, har deal cap aur last-checked date ke saath. 100% free, koi card number nahi.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <Reveal />
      <main className="flex-1">
        <PageHero
          kicker="Hamare Baare Mein"
          title={
            <>
              Har card par bachat, <em className="italic text-gold">aik hi jagah</em>
            </>
          }
          intro="BachatCard.pk is liye banaya gaya hai ke Pakistan ke log apne bank cards par milne wali deals miss na karein — bina har bank ki website alag alag khole."
          crumbs={[{ label: "Home", href: "/" }, { label: "Hamare Baare Mein" }]}
        />
        <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
          <div data-reveal className="grid grid-cols-3 gap-3 text-center">
            {[
              ["25", "Banks covered"],
              ["1335", "Restaurants & jaghein"],
              ["30+", "Cities, pura Pakistan"],
            ].map(([n, label]) => (
              <div key={label} className="rounded-3xl border border-sage bg-paper px-3 py-6">
                <p className="font-display text-3xl font-black text-pine sm:text-4xl">{n}</p>
                <p className="mt-1 text-[12px] font-bold uppercase tracking-[0.14em] text-ink/70">
                  {label}
                </p>
              </div>
            ))}
          </div>

          <section data-reveal className="mt-12">
            <h2 className="font-display text-3xl font-black tracking-tight text-ink">
              Hum kya karte hain?
            </h2>
            <p className="mt-4 text-[17px] leading-[1.85] text-ink/75">
              Pakistan ke 25 banks aur wallets — conventional, Islamic aur wallets — ki card deals hum aik jagah
              jama karte hain: khana, shopping, travel, health, entertainment aur zyada. Har deal ke
              saath discount, cap, valid din, last-checked date likhi hoti hai, expiry jahan bank ne di ho, taake
              counter par ja kar koi hairani na ho.
            </p>
            <p className="mt-4 text-[17px] leading-[1.85] text-ink/75">
              Deals ka data banks ki official websites se liya jata hai. Hum kisi bank se affiliated
              nahi hain, aur discount aakhir mein bank aur merchant ki offer par hi munhasir hota
              hai.
            </p>
          </section>

          <section data-reveal className="mt-12">
            <h2 className="font-display text-3xl font-black tracking-tight text-ink">
              Hamare usool
            </h2>
            <ul className="mt-5 space-y-3 rounded-3xl border border-sage bg-paper p-6">
              {[
                "Sachay numbers — jo ginati homepage par hai, wohi har page par hai. Ginati barha kar nahi likhte.",
                "Har deal par expiry date aur cap — purani deal chhupa kar nahi rakhte.",
                "Sahi categories — pharmacy health mein hai, restaurant khane mein. Lab gym mein nahi milegi.",
                "Koi card number nahi — hum kabhi poora card number, CVV ya password nahi maangte.",
                "100% free — koi membership nahi. Website ka kharcha ads se chalta hai.",
                "Ghalti ho to theek karte hain — har page se ghalti report ki ja sakti hai.",
              ].map((b) => (
                <li key={b} className="flex gap-3 leading-relaxed text-ink/75">
                  <span className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
                  {b}
                </li>
              ))}
            </ul>
          </section>

          <section data-reveal className="mt-12">
            <h2 className="font-display text-3xl font-black tracking-tight text-ink">
              Roman Urdu kyun?
            </h2>
            <p className="mt-4 text-[17px] leading-[1.85] text-ink/75">
              Pakistan ke zyada tar log Roman Urdu parhte aur likhte hain. Discount ki baatein agar
              apni zubaan mein samajh aa jayein to bachat asal mein hoti hai. Isi liye BachatCard ki
              guides aur deals ki tafseel Roman Urdu aur asaan English ke mix mein hai.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/deals"
                className="rounded-full bg-pine px-7 py-3.5 font-bold text-cream transition hover:bg-emerald"
              >
                Deals dekhein
              </Link>
              <Link
                href="/contact"
                className="rounded-full border-2 border-pine px-7 py-3.5 font-bold text-pine transition hover:bg-pine hover:text-cream"
              >
                Rabta karein
              </Link>
            </div>
          </section>
        </article>
        <FaqSection faqs={[
          { q: "BachatCard.pk kya hai?", a: "BachatCard.pk Pakistan ke 25 banks aur wallets ke card discounts aik hi jagah dikhata hai — 2356 verified deals, 1335 jaghein, 26 cities (26 Dec 2026 tak). Har deal par discount, cap, valid din, expiry (jahan bank ne di ho) aur last-checked date likhi hoti hai. Ye 100% free hai aur koi card number nahi manga jata." },
          { q: "BachatCard ka data kahan se aata hai?", a: "Deals banks ki official websites aur official deals portals se li jati hain; NayaPay ki deals us ki official social media se, har deal par source likha hai. Jo maloomat bank ne nahi di (cap ya expiry), wo invent nahi ki jati — wahan 'bank se confirm karein' likha hota hai." },
          { q: "Kya BachatCard kisi bank se affiliated hai?", a: "Nahi. BachatCard kisi bank ya merchant se affiliated nahi hai. Discounts banks aur merchants ki offers par munhasir hain aur badal sakti hain." },
        ]} heading="BachatCard ke baare mein aam sawal" />
      </main>
      <SiteFooter />
    </>
  );
}
