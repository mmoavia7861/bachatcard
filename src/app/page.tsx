import Link from "next/link";
import { ArrowRight, ArrowUpRight, Search } from "lucide-react";
import HeroShowcase, { heroAnchor, heroBill, heroCardLabel, heroPay } from "@/components/HeroShowcase";
import Animations from "@/components/Animations";
import DealCard from "@/components/DealCard";
import Calculator from "@/components/Calculator";
import AlertsForm from "@/components/AlertsForm";
import BrowserAlertsPanel from "@/components/BrowserAlertsPanel";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { banks, categories, cities, deals, formatRs, offersByBank, offersInCity, SITE_STATS } from "@/lib/data";
import { JsonLd } from "@/components/Seo";
import { faqLd } from "@/lib/seo";

function SectionHead({
  no,
  kicker,
  title,
  urdu,
}: {
  no: string;
  kicker: string;
  title: React.ReactNode;
  urdu?: string;
}) {
  return (
    <div data-reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="flex items-center gap-3 text-[12px] font-black uppercase tracking-[0.22em] text-gold-deep">
          <span className="font-display text-base italic text-emerald">{no}</span>
          <span className="h-px w-10 bg-gold" aria-hidden="true" />
          {kicker}
        </p>
        <h2 className="mt-3 font-display text-4xl font-black leading-[1.05] tracking-tight text-ink sm:text-5xl">
          {title}
        </h2>
      </div>
      {urdu && <p className="max-w-xs text-[15px] leading-relaxed text-ink/70">{urdu}</p>}
    </div>
  );
}

const HOME_FAQS: [string, string][] = [
  ["Kya BachatCard free hai?", "Haan, bilkul free. Koi membership, koi subscription nahi. Website par ads se kharcha chalta hai, aap se kuch nahi liya jata."],
  ["Kya mujhe apna card number dena parega?", "Bilkul nahi. Sirf ye batayein ke aap ke paas konsay bank ka konsa card hai. Card number, CVV ya password hum kabhi nahi maangte — jo website maange, us se bachein."],
  ["Deals ka data kahan se aata hai?", "Har deal bank ki official website se li jati hai (NayaPay ki deals us ki official social media se), aur har deal par cap aur last-checked date likhi hoti hai, aur jahan bank ne expiry date di hai wo bhi saaf likhi hoti hai. Phir bhi counter par confirm kar lena behtar hai, kyunke banks offers badal sakte hain."],
  ["Bachat pakki hai ya andaza?", "Discount bank ki offer ke mutabiq hota hai, cap aur din ki shart ke saath — ye sab deal par saaf likha hota hai. Aakhri discount bank aur merchant hi confirm karte hain jab aap pay karte hain."],
  ["Mera sheher list mein nahi hai, phir?", `Hum ${SITE_STATS.cities} cities cover karte hain aur barha rahe hain. Apna sheher search karein — agar deals kam hain to hum utni hi dikhayein ge jitni asal mein hain, ginati barha kar nahi.`],
  ["Pakistan mein sab se zyada restaurant discount konsa card deta hai?", `${SITE_STATS.updated} tak BachatCard par listed ${SITE_STATS.offers.toLocaleString("en-US")} verified deals ke mutabiq aaj sab se zyada restaurant discount ${heroAnchor.discount}% hai — ${heroAnchor.merchant.name} par ${heroCardLabel} se, cap aur shart deal par saaf likhi hai. Premium cards (Visa Infinite, Mastercard World, Signature) par aam tor par 40–50% tak milta hai. Aap ke kharchay aur sheher ke hisaab se best card janne ke liye Konsa Card page par 4 sawalon ka jawab dein — jawab asal deals gin kar diya jata hai.`],
];

export default function Home() {
  return (
    <>
      <Animations />

      <SiteHeader />

      <main className="flex-1">
        {/* ---------- hero: pinned scroll showcase ---------- */}
        <HeroShowcase />

        {/* honest stats — asal numbers HTML mein hain (crawler ko bhi yehi
            dikhte hain, kabhi 0 nahi); animation sirf 80% se count-up hai */}
        <section aria-label="BachatCard numbers" className="relative border-b-2 border-pine bg-paper">
          <dl className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-sage px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
            <div className="px-4 py-5 text-center sm:py-6">
              <dd data-count={SITE_STATS.banks} className="font-display text-3xl font-black text-pine sm:text-4xl">{SITE_STATS.banks}</dd>
              <dt className="mt-1 text-[12px] font-bold uppercase tracking-[0.14em] text-ink/70">Banks covered</dt>
            </div>
            <div className="px-4 py-5 text-center sm:py-6">
              <dd data-count={SITE_STATS.places} data-format="comma" className="font-display text-3xl font-black text-pine sm:text-4xl">{SITE_STATS.places}</dd>
              <dt className="mt-1 text-[12px] font-bold uppercase tracking-[0.14em] text-ink/70">Restaurants &amp; jaghein</dt>
            </div>
            <div className="px-4 py-5 text-center sm:py-6">
              <dd data-count={SITE_STATS.cities} className="font-display text-3xl font-black text-pine sm:text-4xl">{SITE_STATS.cities}</dd>
              <dt className="mt-1 text-[12px] font-bold uppercase tracking-[0.14em] text-ink/70">Cities, pura Pakistan</dt>
            </div>
            <div className="px-4 py-5 text-center sm:py-6">
              <dd className="font-display text-3xl font-black text-pine sm:text-4xl">{SITE_STATS.offers.toLocaleString("en-US")}</dd>
              <dt className="mt-1 text-[12px] font-bold uppercase tracking-[0.14em] text-ink/70">Verified deals listed</dt>
            </div>
          </dl>
        </section>

        {/* ---------- merchant marquee ---------- */}
        <div className="overflow-hidden bg-[#0e2417] py-4" aria-hidden="true">
          <div className="marquee-track flex w-max items-center gap-10 pr-10">
            {[0, 1].map((half) => (
              <span key={half} className="flex items-center gap-10">
                {[
                  [heroAnchor.merchant.name, false],
                  [`${SITE_STATS.places} JAGHEIN`, true],
                  ["Bar.B.Q Tonight", false],
                  ["Chaaye Khana", false],
                  [`${heroAnchor.discount}% TAK OFF`, true],
                  ["Salt'n Pepper", false],
                  ["Cinepax", false],
                  [`${SITE_STATS.banks} BANKS`, true],
                  ["DVAGO", false],
                  ["Kolachi", false],
                  [`${SITE_STATS.cities} CITIES`, true],
                  ["Ginsoy", false],
                ].map(([label, bold]) => (
                  <span key={String(label)} className="flex items-center gap-10 whitespace-nowrap">
                    <span
                      className={
                        bold
                          ? "font-display text-xl font-black tracking-wide text-gold"
                          : "font-display text-xl font-bold italic text-cream/85"
                      }
                    >
                      {label}
                    </span>
                    <span className="h-2 w-2 rotate-45 bg-gold" />
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
        <div className="diamond-strip" aria-hidden="true" />

        {/* ---------- deals ---------- */}
        <section id="deals" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <SectionHead
            no="01"
            kicker="Top Deals"
            title={
              <>
                Aaj ki sab se bari <em className="italic text-emerald">bachat</em>
              </>
            }
            urdu="Har deal par cap, din aur last-checked date saaf likhi hai — koi chhupa huwa jhanjhat nahi. Data bank ki official website se liya jata hai."
          />
          <form
            data-reveal
            action={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/deals/`}
            role="search"
            className="mb-6 flex max-w-2xl items-center gap-2 rounded-2xl border-2 border-sage bg-paper p-2 shadow-[0_18px_40px_-20px_rgba(6,63,39,0.35)] focus-within:border-emerald"
          >
            <Search size={20} className="ml-2 shrink-0 text-emerald" aria-hidden="true" />
            <label htmlFor="deal-search" className="sr-only">
              Restaurant, bank ya city dhoondein
            </label>
            <input
              id="deal-search"
              name="q"
              type="search"
              placeholder="Restaurant, bank ya city likhein…"
              className="min-w-0 flex-1 bg-transparent text-[15px] font-medium text-ink outline-none placeholder:text-ink/70"
            />
            <button
              type="submit"
              className="shrink-0 rounded-xl bg-gold px-5 py-3 text-sm font-black text-[#3a2a00] transition hover:bg-[#ffc61a]"
            >
              Dhoondein
            </button>
          </form>
          <nav data-reveal className="mb-8 flex flex-wrap gap-2" aria-label="Categories">
            <Link
              href="/deals"
              className="rounded-full bg-pine px-4.5 py-2.5 text-sm font-bold text-cream"
            >
              Sab Deals
            </Link>
            {categories.map((c) => (
              <Link
                key={c.slug}
                href={`/categories/${c.slug}`}
                className="rounded-full border border-sage bg-paper px-4.5 py-2.5 text-sm font-semibold text-ink/70 transition hover:border-emerald hover:text-emerald"
              >
                {c.name}
              </Link>
            ))}
          </nav>
          <div data-deals-grid className="grid gap-5 lg:grid-cols-2">
            {deals.map((d) => (
              <DealCard key={d.merchant} deal={d} />
            ))}
          </div>
          <div data-reveal className="mt-10 text-center">
            <Link
              href="/deals"
              className="inline-flex items-center gap-2 rounded-full border-2 border-pine px-7 py-3.5 font-bold text-pine transition hover:bg-pine hover:text-cream"
            >
              Saari deals dekhein <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* ---------- calculator + card fan ---------- */}
        <section id="calculator" className="grain relative overflow-hidden bg-pine">
          <div
            aria-hidden="true"
            className="outline-word pointer-events-none absolute -bottom-8 right-0 select-none whitespace-nowrap font-display text-[15vw] font-black leading-none opacity-60"
            style={{ WebkitTextStrokeColor: "rgba(245,179,1,0.18)" }}
          >
            BACHAT
          </div>
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
            <div data-reveal>
              <p className="flex items-center gap-3 text-[12px] font-black uppercase tracking-[0.22em] text-gold">
                <span className="font-display text-base italic text-cream">02</span>
                <span className="h-px w-10 bg-gold" aria-hidden="true" />
                Bachat Ginain
              </p>
              <h2 className="mt-3 font-display text-4xl font-black leading-[1.05] tracking-tight text-cream sm:text-5xl">
                Konsa card sab se{" "}
                <em className="italic text-gold">best</em> hai?
              </h2>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-cream/70">
                Bill likhein, hum har card ki bachat gin kar tartib se laga dein ge — sab se zyada
                bachat wala card sab se oopar. Counter par kharay ho kar sochna khatam.
              </p>

              {/* scroll-driven card fan */}
              <div data-fan className="relative mx-auto mt-10 h-52 max-w-md" aria-hidden="true">
                <div
                  data-fan-card="left"
                  className="absolute left-1/2 top-6 h-40 w-64 -translate-x-[94%] rounded-3xl bg-gradient-to-br from-[#1c2b22] to-[#0b1710] p-5 text-cream shadow-2xl"
                >
                  <p className="font-display text-xl font-bold">HBL</p>
                  <p className="mt-1 text-[10px] font-bold tracking-[0.18em] text-gold">WORLD ELITE • 40% OFF</p>
                  <p className="mt-12 font-mono text-xs tracking-widest text-cream/70">•••• •••• •••• 2026</p>
                </div>
                <div
                  data-fan-card="right"
                  className="absolute left-1/2 top-6 h-40 w-64 -translate-x-[6%] rounded-3xl bg-gradient-to-br from-gold to-[#d98e00] p-5 text-[#3a2a00] shadow-2xl"
                >
                  <p className="font-display text-xl font-bold">Bank Alfalah</p>
                  <p className="mt-1 text-[10px] font-bold tracking-[0.18em]">PREMIER • 50% OFF</p>
                  <p className="mt-12 font-mono text-xs tracking-widest">•••• •••• •••• 2026</p>
                </div>
                <div
                  data-fan-card="mid"
                  className="absolute left-1/2 top-2 z-10 h-44 w-72 -translate-x-1/2 rounded-3xl border border-white/20 bg-gradient-to-br from-leaf to-emerald p-5 text-cream shadow-2xl"
                >
                  <p className="font-display text-2xl font-black">
                    Bachat<span className="text-gold">Card</span>
                  </p>
                  <p className="mt-1 text-[10px] font-bold tracking-[0.18em] text-gold">HAR CARD PAR BACHAT</p>
                  <p className="mt-14 font-mono text-sm tracking-widest">•••• •••• •••• 2026</p>
                </div>
              </div>
            </div>
            <div data-reveal>
              <Calculator />
            </div>
          </div>
        </section>

        {/* ---------- banks ---------- */}
        <section id="banks" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <SectionHead
            no="03"
            kicker="Banks"
            title={
              <>
                Apne bank ki deals <em className="italic text-emerald">dekhein</em>
              </>
            }
            urdu={`${SITE_STATS.banks} banks aur wallets ke debit aur credit cards — har bank ka apna page, us ki saari deals aik saath.`}
          />
          <div data-reveal className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {banks.filter((b) => offersByBank(b.slug).length > 0).map((b) => (
              <Link
                key={b.slug}
                href={`/banks/${b.slug}`}
                className="group flex items-center justify-between rounded-2xl border border-sage bg-paper px-5 py-5 transition duration-300 hover:-translate-y-1 hover:border-emerald hover:shadow-[0_16px_32px_-16px_rgba(6,63,39,0.35)]"
              >
                <span className="font-display text-lg font-bold text-ink group-hover:text-emerald">{b.short}</span>
                <ArrowUpRight size={18} className="text-gold-deep transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </Link>
            ))}
          </div>
          <div data-reveal className="mt-8 text-center">
            <Link href="/banks" className="inline-flex items-center gap-2 font-bold text-emerald transition hover:gap-3">
              Saaray {SITE_STATS.banks} banks dekhein <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* ---------- teen tap: 3 steps ---------- */}
        <section id="how" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div data-reveal className="mb-12 flex flex-wrap items-end justify-between gap-5">
            <h2 className="font-display text-5xl font-black uppercase leading-[0.95] tracking-tight text-ink sm:text-6xl lg:text-7xl">
              Teen tap.
              <br />
              <span className="text-emerald">Phir bas bachat.</span>
            </h2>
            <p className="max-w-sm text-[16px] leading-relaxed text-ink/70">
              Koi card number nahi, koi account link nahi. Sirf batayein konsay bank ke cards hain —
              har deal tartib se lag jayegi, sab se zyada bachat wali sab se oopar.
            </p>
          </div>

          <ol className="grid gap-5 lg:grid-cols-3">
            {/* 01 — bank select */}
            <li data-reveal className="rounded-[32px] border border-sage bg-paper p-7">
              <span className="inline-flex rounded-xl bg-mint px-3 py-1.5 font-display text-lg font-black text-emerald">01</span>
              <h3 className="mt-5 font-display text-3xl font-black uppercase leading-tight text-ink">
                Apna bank
                <br />
                chunein
              </h3>
              <p className="mt-3 leading-relaxed text-ink/70">
                {SITE_STATS.banks} banks aur wallets Pakistan bhar se. Jo cards jeb mein hain, wohi select karein.
              </p>
              <div className="mt-6 flex flex-wrap gap-2" aria-hidden="true">
                {["HBL", "UBL", "Meezan", "Alfalah", "MCB", "Askari", "Faysal", "Habib"].map((b, i) => (
                  <span
                    key={b}
                    className={
                      [2, 3, 5].includes(i)
                        ? "rounded-full bg-emerald px-4 py-2 text-sm font-bold text-cream"
                        : "rounded-full bg-mint px-4 py-2 text-sm font-semibold text-ink/65"
                    }
                  >
                    {b}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex gap-2" aria-hidden="true">
                <span className="rounded-full bg-ink px-4 py-2 text-sm font-bold text-cream">Debit</span>
                <span className="rounded-full border border-sage px-4 py-2 text-sm font-semibold text-ink/65">Credit</span>
                <span className="rounded-full border border-sage px-4 py-2 text-sm font-semibold text-ink/65">Islamic</span>
              </div>
            </li>

            {/* 02 — deals matched */}
            <li data-reveal className="relative overflow-hidden rounded-[32px] bg-emerald p-7 text-cream">
              <span className="inline-flex rounded-xl bg-cream px-3 py-1.5 font-display text-lg font-black text-emerald">02</span>
              <h3 className="mt-5 font-display text-3xl font-black uppercase leading-tight">
                Deals apne
                <br />
                aap match
              </h3>
              <p className="mt-3 leading-relaxed text-cream/75">
                Jo offers aap ke cards kholte hain, wohi nazar aayein gi — qareeb ki, sab se zyada
                bachat wali pehle.
              </p>
              <div className="relative mt-8 h-44" aria-hidden="true">
                <div className="absolute bottom-0 left-0 h-36 w-56 -rotate-[10deg] rounded-3xl bg-gradient-to-br from-[#1c2b22] to-[#0b1710] p-4 shadow-2xl">
                  <p className="font-display text-lg font-bold">HBL</p>
                  <p className="mt-8 font-mono text-[11px] tracking-widest text-cream/70">•••• •••• •••• 2026</p>
                </div>
                <div className="absolute bottom-2 right-0 h-36 w-56 rotate-[6deg] rounded-3xl bg-gradient-to-br from-leaf to-pine p-4 shadow-2xl">
                  <p className="font-display text-lg font-black">
                    Bachat<span className="text-gold">Card</span>
                  </p>
                  <p className="mt-8 font-mono text-[11px] tracking-widest">•••• •••• •••• 2026</p>
                </div>
                <span className="absolute right-2 top-0 rotate-3 rounded-full bg-gold px-3.5 py-1.5 text-[12px] font-black text-[#3a2a00] shadow-lg">
                  164 DEALS
                </span>
              </div>
            </li>

            {/* 03 — pay with winner */}
            <li data-reveal className="rounded-[32px] bg-ink p-7 text-cream">
              <span className="inline-flex rounded-xl bg-gold px-3 py-1.5 font-display text-lg font-black text-[#3a2a00]">03</span>
              <h3 className="mt-5 font-display text-3xl font-black uppercase leading-tight">
                Best card se
                <br />
                pay karein
              </h3>
              <p className="mt-3 leading-relaxed text-cream/70">
                Counter par BachatCard bata dega konsa card bill sab se zyada kaatega.
              </p>
              <div className="mt-8 rounded-3xl bg-white/[0.07] p-5" aria-hidden="true">
                <p className="text-[11px] font-black uppercase tracking-[0.18em] text-cream/65">
                  Bill — {heroAnchor.merchant.name}
                </p>
                <p className="mt-1 text-sm font-semibold text-cream/60 line-through">{formatRs(heroBill)}</p>
                <p className="font-display text-4xl font-black leading-none text-gold">{formatRs(heroPay)}</p>
                <p className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-[13px] font-semibold">
                  <span>{heroCardLabel} • {heroAnchor.discount}% OFF</span>
                  <span className="rounded-full bg-gold px-2.5 py-1 text-[11px] font-black text-[#3a2a00]">Best card</span>
                </p>
              </div>
            </li>
          </ol>
        </section>

        {/* ---------- cities ---------- */}
        <section id="cities" className="border-y border-sage bg-mint/50">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <SectionHead
              no="04"
              kicker="Cities"
              title={
                <>
                  Pura Pakistan, <em className="italic text-emerald">sachay numbers</em>
                </>
              }
              urdu={`${SITE_STATS.cities} cities cover hain — choti city ke page par sirf usi city ki asal deals, Karachi wali ginati nahi.`}
            />
            <ul data-reveal className="grid gap-x-12 sm:grid-cols-2">
              {cities.slice(0, 8).map((c) => (
                <li key={c.slug} className="border-b border-sage">
                  <Link href={`/cities/${c.slug}`} className="group flex items-baseline justify-between py-4">
                    <span className="font-display text-2xl font-bold text-ink transition group-hover:text-emerald">
                      {c.name}
                    </span>
                    <span className="flex items-center gap-2 text-sm font-semibold text-ink/70">
                      {offersInCity(c.slug).length} deals is sheher mein
                      <ArrowRight size={16} className="text-gold-deep transition group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <div data-reveal className="mt-8">
              <Link href="/cities" className="inline-flex items-center gap-2 font-bold text-emerald transition hover:gap-3">
                Saari {SITE_STATS.cities} cities dekhein <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* ---------- deal alerts ---------- */}
        <section id="alerts" className="grain relative overflow-hidden bg-pine">
          <div className="relative mx-auto grid max-w-7xl items-start gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
            <div data-reveal>
              <p className="flex items-center gap-3 text-[12px] font-black uppercase tracking-[0.22em] text-gold">
                <span className="font-display text-base italic text-cream">05</span>
                <span className="h-px w-10 bg-gold" aria-hidden="true" />
                Deal Alerts
              </p>
              <h2 className="mt-3 font-display text-4xl font-black leading-[1.05] tracking-tight text-cream sm:text-5xl">
                Nayi deal aaye, <em className="italic text-gold">khabar</em> sab se pehle
                aap ko
              </h2>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-cream/70">
                Bina signup browser notifications on karein — apne cards aur categories ki
                nayi deal aaye to khabar milegi. Spam bilkul nahi, kabhi bhi band kar sakte
                hain.
              </p>
              <p className="mt-5 max-w-lg rounded-2xl border border-dashed border-gold/50 bg-gold/10 px-5 py-4 text-sm leading-relaxed text-cream/75">
                <strong className="text-gold">Sachi baat:</strong> browser notification abhi
                live hai — site khulte hi nayi deals ki khabar mil jati hai. Site band honay
                par bhejna aur email/WhatsApp alerts server ke baad honge.
              </p>
            </div>
            <div
              data-reveal
              className="rounded-[32px] border border-white/15 bg-white/[0.06] p-6 backdrop-blur-sm sm:p-8"
            >
              <BrowserAlertsPanel dark />
              <div className="my-8 border-t border-dashed border-white/20" />
              <p className="mb-5 text-sm font-semibold text-cream/70">
                Email / WhatsApp alerts abhi tayyar ho rahe hain — subscription save kar dein:
              </p>
              <AlertsForm dark />
            </div>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section id="faq" className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:py-24">
          <SectionHead
            no="06"
            kicker="Sawal Jawab"
            title={
              <>
                Aam <em className="italic text-emerald">sawal</em>
              </>
            }
          />
          <JsonLd data={faqLd(HOME_FAQS.map(([q, a]) => ({ q, a })))} />
          <div data-reveal className="divide-y divide-sage border-y border-sage">
            {HOME_FAQS.map(([q, a]) => (
              <details key={q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl font-bold text-ink marker:hidden">
                  {q}
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-sage text-emerald transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-2xl leading-relaxed text-ink/65">{a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* ---------- CTA ---------- */}
        <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
          <div
            data-reveal
            className="grain relative overflow-hidden rounded-[36px] bg-gold px-6 py-14 text-center sm:px-12"
          >
            <p className="text-[12px] font-black uppercase tracking-[0.22em] text-[#8a6100]">
              Aaj hi shuru karein
            </p>
            <h2 className="mx-auto mt-4 max-w-2xl font-display text-4xl font-black leading-[1.05] tracking-tight text-[#3a2a00] sm:text-6xl">
              Agli dafa bill aaye, <em className="italic">bachat</em> pakki.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg font-medium text-[#3a2a00]/70">
              Apne cards select karein aur dekhein aap kitni bachat miss kar rahe thay — {SITE_STATS.banks} banks aur wallets,{" "}
              {SITE_STATS.places} jaghein, {SITE_STATS.cities} cities.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/mere-cards"
                className="inline-flex items-center gap-2 rounded-full bg-pine px-8 py-4 font-bold text-cream shadow-xl shadow-pine/30 transition hover:bg-emerald"
              >
                Mere Cards select karein <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link
                href="/konsa-card"
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#3a2a00]/40 px-8 py-4 font-bold text-[#3a2a00] transition hover:border-[#3a2a00]"
              >
                Konsa card loon?
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
