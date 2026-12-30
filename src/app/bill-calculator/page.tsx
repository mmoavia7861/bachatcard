import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { AnswerBlock, FaqSection } from "@/components/Seo";
import Reveal from "@/components/Reveal";
import { PageHero, SiteFooter, SiteHeader } from "@/components/SiteChrome";
import BillCalculator from "@/components/bill-calculator/BillCalculator";
import { SITE_STATS, formatRs } from "@/lib/data";

export const metadata: Metadata = pageMetadata({
  title: "Bill Calculator — Konsay Card Par Kitni Bachat Hogi? | BachatCard.pk",
  description:
    "Bill ki raqam likhein aur jagah ya category chunein — BachatCard asal listed deals par cap ke baad rupee bachat gin kar tartib se dikhata hai. Konsa bank card sab se zyada bachat dega, counter se pehle jaan lein. 100% free, card number nahi chahiye.",
  keywords: [
    "bill calculator Pakistan",
    "card discount calculator",
    "konsay card par kitni bachat",
    "bank card discount calculate",
    "cap ke baad bachat",
  ],
  path: "/bill-calculator",
});

const EXAMPLES = [
  { bill: 2000, pct: 55, cap: null as number | null, label: "Pizza Bake par Easypaisa 55% off (cap bank ne nahi diya)" },
  { bill: 5000, pct: 50, cap: 25000, label: "50% off, cap Rs. 25,000" },
  { bill: 10000, pct: 40, cap: 3000, label: "40% off lekin cap sirf Rs. 3,000" },
  { bill: 3000, pct: 25, cap: 1500, label: "25% off, cap Rs. 1,500" },
];

export default function BillCalculatorPage() {
  return (
    <>
      <SiteHeader />
      <Reveal />
      <main className="flex-1">
        <PageHero
          kicker="Bill Calculator"
          title={
            <>
              Bill par asal mein <em className="italic text-gold">kitni bachat</em> hogi?
            </>
          }
          intro="Sirf percent dekh kar dhoka ho jata hai — asal bachat cap ke baad banti hai. Jagah ya category chunein, bill likhein, hum asal listed deals gin kar bata dein ge konsa card sab se zyada rupee bachayega."
          crumbs={[{ label: "Home", href: "/" }, { label: "Bill Calculator" }]}
        />

        <AnswerBlock>
          <strong>Seedha jawab:</strong> Bachat = bill × discount%, lekin cap se zyada kabhi nahi.
          Masalan {formatRs(2000)} ke bill par 55% off ka matlab {formatRs(1100)} bachat hai — lekin
          agar cap {formatRs(500)} ho to bachat sirf {formatRs(500)} hogi. Neeche calculator{" "}
          <strong>{SITE_STATS.offers} asal listed deals</strong> par ye hisaab laga kar tartib se
          dikhata hai; jahan bank ne cap nahi diya wahan bachat ko saaf &ldquo;andaza&rdquo; likha
          hai.
        </AnswerBlock>

        <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <Suspense
            fallback={
              <div className="rounded-[28px] border border-sage bg-paper px-6 py-14 text-center font-semibold text-ink/60">
                Calculator load ho raha hai…
              </div>
            }
          >
            <BillCalculator />
          </Suspense>

          {/* ---------- samjhaya gaya hisaab (server-rendered) ---------- */}
          <section data-reveal aria-labelledby="hisaab" className="mt-16">
            <h2 id="hisaab" className="font-display text-3xl font-black text-ink sm:text-4xl">
              Bachat ka hisaab kaise banta hai?
            </h2>
            <p className="mt-2 max-w-3xl leading-relaxed text-ink/70">
              Har deal par do cheezein hoti hain: discount percent aur cap (zyada se zyada bachat ki
              hadd). Bachat dono mein se choti raqam hoti hai. Neeche misalein hain:
            </p>
            <div className="mt-6 overflow-x-auto rounded-3xl border border-sage bg-paper shadow-[0_18px_40px_-24px_rgba(6,63,39,0.35)]">
              <table className="w-full min-w-[620px] text-left text-[15px]">
                <caption className="sr-only">
                  Bill, discount aur cap se asal bachat ki misalein
                </caption>
                <thead>
                  <tr className="border-b border-sage bg-mint/60 text-[12px] font-black uppercase tracking-[0.12em] text-pine">
                    <th scope="col" className="px-5 py-3.5">Misal</th>
                    <th scope="col" className="px-5 py-3.5 text-right">Bill</th>
                    <th scope="col" className="px-5 py-3.5 text-right">Discount</th>
                    <th scope="col" className="px-5 py-3.5 text-right">Cap</th>
                    <th scope="col" className="px-5 py-3.5 text-right">Asal bachat</th>
                    <th scope="col" className="px-5 py-3.5 text-right">Dene hain</th>
                  </tr>
                </thead>
                <tbody>
                  {EXAMPLES.map((e) => {
                    const raw = Math.round((e.bill * e.pct) / 100);
                    const saving = e.cap !== null ? Math.min(raw, e.cap) : raw;
                    return (
                      <tr key={e.label} className="border-b border-sage/60 last:border-0 hover:bg-cream">
                        <td className="px-5 py-4 font-semibold leading-snug text-ink">{e.label}</td>
                        <td className="px-5 py-4 text-right font-bold text-ink/70">{formatRs(e.bill)}</td>
                        <td className="px-5 py-4 text-right font-black text-emerald">{e.pct}%</td>
                        <td className="px-5 py-4 text-right font-bold text-ink/70">
                          {e.cap !== null ? formatRs(e.cap) : "bank se confirm karein"}
                        </td>
                        <td className="px-5 py-4 text-right font-display text-lg font-black text-gold-deep">
                          {e.cap === null ? "andazan " : ""}
                          {formatRs(saving)}
                        </td>
                        <td className="px-5 py-4 text-right font-bold text-ink">
                          {formatRs(e.bill - saving)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="mt-8 grid gap-4 lg:grid-cols-2">
              <div className="rounded-3xl border border-sage bg-paper p-6">
                <h3 className="font-display text-2xl font-black text-ink">Din aur expiry bhi dekhein</h3>
                <div className="mt-3 space-y-3 leading-relaxed text-ink/65">
                  <p>
                    Kuch deals sirf khaas dinon mein chalti hain — masalan sirf Sunday ya sirf
                    Friday. Calculator mein aaj chalne wali deals pehle aati hain, aur jo deal aaj
                    nahi chalti us par saaf note lagta hai ke woh kis din chalegi. Deal chhupayi
                    nahi jati.
                  </p>
                  <p>
                    Khatam ho chuki (expired) deals result mein aati hi nahi. Jahan bank ne din ya
                    cap nahi diya, wahan &ldquo;bank se confirm karein&rdquo; likha hai — hum kuch
                    invent nahi karte.
                  </p>
                </div>
              </div>
              <div className="rounded-3xl border border-emerald/30 bg-mint p-6">
                <h3 className="font-display text-2xl font-black text-pine">Apne cards par ginain</h3>
                <div className="mt-3 space-y-3 leading-relaxed text-ink/70">
                  <p>
                    <Link href="/mere-cards" className="font-black text-emerald underline underline-offset-4">
                      Mere Cards
                    </Link>{" "}
                    mein apne cards select kar lein (sirf naam, card number kabhi nahi) — phir
                    &ldquo;Sirf mere cards&rdquo; toggle se calculator sirf unhi cards ki deals
                    ginay ga jo aap ke paas asal mein hain.
                  </p>
                  <p>
                    Naya card lene ka soch rahe hain?{" "}
                    <Link href="/konsa-card" className="font-black text-emerald underline underline-offset-4">
                      Konsa Card Loon?
                    </Link>{" "}
                    par 4 sawalon se ranking dekh lein, aur saari deals{" "}
                    <Link href="/deals" className="font-black text-emerald underline underline-offset-4">
                      Deals
                    </Link>{" "}
                    page par hain.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </section>

        <FaqSection
          faqs={[
            {
              q: "Bill par card discount ki asal bachat kaise ginain?",
              a: "Bachat = bill × discount percent, lekin cap (zyada se zyada bachat ki hadd) se zyada kabhi nahi. Masalan Rs. 10,000 ke bill par 40% off ka matlab Rs. 4,000 hai, lekin cap Rs. 3,000 ho to asal bachat Rs. 3,000 hi hogi aur dene Rs. 7,000 hain. Oopar calculator ye hisaab har asal deal par laga kar tartib se dikhata hai.",
            },
            {
              q: "Calculator mein 'andaza bachat' kyun likha aata hai?",
              a: "Jahan bank ne deal ka cap publish nahi kiya, wahan bachat percent se gini jati hai lekin asal bachat cap ki wajah se kam ho sakti hai. Is liye hum use pakka dawa nahi kehte — 'andaza' likh kar saaf bata dete hain ke bank se confirm karein.",
            },
            {
              q: "Kya calculator sirf mere cards ki deals dikha sakta hai?",
              a: "Haan. Mere Cards mein apne cards select karein (sirf card ka naam, number kabhi nahi manga jata) aur calculator mein 'Sirf mere cards' toggle on kar dein — phir sirf unhi cards par lagne wali deals rank hongi. Cards save hon to toggle khud on ho jata hai.",
            },
            {
              q: "Deal aaj nahi chalti to calculator kya karta hai?",
              a: "Deal chhupayi nahi jati. Aaj chalne wali deals tartib mein pehle aati hain, aur jo deal aaj nahi chalti us par saaf note lagta hai ke woh kis din chalegi — masalan 'Aaj ye deal nahi chalegi — Itwaar ko chalti hai'. Khatam ho chuki deals result mein aati hi nahi.",
            },
            {
              q: "Kya ye bachat pakki hai?",
              a: "Calculator asal listed deals par hisaab lagata hai, lekin aakhri discount payment ke waqt bank aur merchant hi confirm karte hain. Deals banks ki official websites se check ki gayi hain aur har deal par last-checked date likhi hoti hai; istemal se pehle cap aur din confirm kar lena behtar hai.",
            },
          ]}
        />
      </main>
      <SiteFooter />
    </>
  );
}
