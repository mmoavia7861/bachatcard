import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { AnswerBlock, FaqSection } from "@/components/Seo";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { PageHero, SiteFooter, SiteHeader } from "@/components/SiteChrome";
import KonsaCardQuiz from "@/components/konsa-card/KonsaCardQuiz";
import type { CityOption } from "@/components/mere-cards/MereCardsClient";
import { allOffers, cities, offersInCity } from "@/lib/data";

export const metadata: Metadata = pageMetadata({
  title: "Konsa Card Best Hai Discount Ke Liye? — Which Card Is Best in Pakistan | BachatCard.pk",
  description:
    "Debit ya credit, Islamic ya conventional — 4 sawalon ka jawab dein aur hum asal listed deals gin kar batayein ge konsa bank card aap ke kharchay par sab se zyada bachat deta hai. Koi fees ya eligibility ka dawa nahi, sirf deals ka data.",
  keywords: [
    "konsa card loon",
    "best bank card Pakistan discounts",
    "konsa debit card best hai",
    "Islamic bank card deals",
  ],
  path: "/konsa-card",
});

export default function KonsaCardPage() {
  const offers = allOffers();

  const cityOptions: CityOption[] = cities
    .map((city) => ({
      slug: city.slug,
      name: city.name,
      dealCount: offersInCity(city.slug).length,
    }))
    .sort((a, b) => b.dealCount - a.dealCount || a.name.localeCompare(b.name));

  // Sab se zyada deals walay cards — saari listed deals gin kar (server par,
  // taake table baghair JavaScript ke bhi nazar aaye).
  const byCard = new Map<
    string,
    {
      cardSlug: string;
      cardName: string;
      cardType: "Debit" | "Credit";
      bankSlug: string;
      bankName: string;
      count: number;
      max: number;
      discountSum: number;
    }
  >();
  for (const offer of offers) {
    const row = byCard.get(offer.cardSlug);
    if (row) {
      row.count += 1;
      row.discountSum += offer.discount;
      row.max = Math.max(row.max, offer.discount);
    } else {
      byCard.set(offer.cardSlug, {
        cardSlug: offer.cardSlug,
        cardName: offer.card.name,
        cardType: offer.card.type,
        bankSlug: offer.bank.slug,
        bankName: offer.bank.name,
        count: 1,
        max: offer.discount,
        discountSum: offer.discount,
      });
    }
  }
  const topCards = [...byCard.values()]
    .map((row) => ({ ...row, avg: Math.round(row.discountSum / row.count) }))
    .sort((a, b) => b.count - a.count || b.max - a.max || b.avg - a.avg)
    .slice(0, 10);

  return (
    <>
      <SiteHeader />
      <Reveal />
      <main className="flex-1">
        <PageHero
          kicker="Konsa Card Loon?"
          title={
            <>
              Konsa card sab se zyada <em className="italic text-gold">bachat</em> deta hai?
            </>
          }
          intro="Andazay nahi — asal listed deals gin kar jawab. Neeche 4 sawalon ka jawab dein, hum aap ke kharchay aur sheher ke hisaab se woh cards tartib dein ge jin par is waqt sab se zyada deals chal rahi hain."
          crumbs={[{ label: "Home", href: "/" }, { label: "Konsa Card Loon?" }]}
        />

                <AnswerBlock>
          <strong>Seedha jawab:</strong> Discounts ke liye best card aap ke kharchay aur sheher par munhasir hai. Premium
          cards par restaurant deals 40–50% tak jaati hain (cap ke saath), aam debit cards par 15–30% aam hai. Neeche
          4 sawalon ka jawab dein — ranking <strong>1762 asal listed deals</strong> gin kar banti hai, andazay se nahi.
        </AnswerBlock>
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <KonsaCardQuiz cityOptions={cityOptions} />

          {/* ---------- data table (server-rendered) ---------- */}
          <section data-reveal aria-labelledby="top-cards" className="mt-16">
            <h2 id="top-cards" className="font-display text-3xl font-black text-ink sm:text-4xl">
              Sab se zyada deals walay cards
            </h2>
            <p className="mt-2 max-w-3xl leading-relaxed text-ink/70">
              Yeh table quiz se alag hai — is mein saari categories aur saaray shehron ki listed
              deals gin kar woh 10 cards diye gaye hain jin par is waqt sab se zyada deals chal
              rahi hain. Kul {offers.length} listed deals gin kar banayi gayi hai.
            </p>

            <div className="mt-6 overflow-x-auto rounded-3xl border border-sage bg-paper shadow-[0_18px_40px_-24px_rgba(6,63,39,0.35)]">
              <table className="w-full min-w-[640px] text-left text-[15px]">
                <caption className="sr-only">
                  Sab se zyada listed deals walay 10 bank cards — deals ki ginati, sab se zyada
                  discount aur average discount ke saath
                </caption>
                <thead>
                  <tr className="border-b border-sage bg-mint/60 text-[12px] font-black uppercase tracking-[0.12em] text-pine">
                    <th scope="col" className="px-5 py-3.5">#</th>
                    <th scope="col" className="px-5 py-3.5">Card</th>
                    <th scope="col" className="px-5 py-3.5">Bank</th>
                    <th scope="col" className="px-5 py-3.5">Type</th>
                    <th scope="col" className="px-5 py-3.5 text-right">Deals</th>
                    <th scope="col" className="px-5 py-3.5 text-right">Sab se zyada off</th>
                    <th scope="col" className="px-5 py-3.5 text-right">Average off</th>
                  </tr>
                </thead>
                <tbody>
                  {topCards.map((row, index) => (
                    <tr
                      key={row.cardSlug}
                      className="border-b border-sage/60 last:border-0 hover:bg-cream"
                    >
                      <td className="px-5 py-4 font-display text-lg font-black text-gold-deep">
                        {index + 1}
                      </td>
                      <td className="px-5 py-4 font-bold leading-snug text-ink"><Link href={`/cards/${row.cardSlug}`} className="transition hover:text-emerald hover:underline">{row.cardName}</Link></td>
                      <td className="px-5 py-4">
                        <Link
                          href={`/banks/${row.bankSlug}`}
                          className="font-semibold text-emerald transition hover:underline"
                        >
                          {row.bankName}
                        </Link>
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-2.5 py-1 text-[11px] font-black uppercase tracking-wide ${
                            row.cardType === "Credit"
                              ? "bg-pine text-gold"
                              : "bg-sage/70 text-pine"
                          }`}
                        >
                          {row.cardType}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right font-display text-lg font-black text-ink">
                        {row.count}
                      </td>
                      <td className="px-5 py-4 text-right font-bold text-emerald">{row.max}%</td>
                      <td className="px-5 py-4 text-right font-bold text-ink/70">{row.avg}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-8 grid gap-4 lg:grid-cols-2">
              <div className="rounded-3xl border border-sage bg-paper p-6">
                <h3 className="font-display text-2xl font-black text-ink">
                  Tartib kaise banti hai?
                </h3>
                <div className="mt-3 space-y-3 leading-relaxed text-ink/65">
                  <p>
                    Quiz mein har card ke liye sirf woh deals gini jati hain jo aap ki pasand se
                    match karti hain — kharchay ki category, aap ka sheher (pura-Pakistan wali
                    deals shamil), Debit/Credit aur Islamic/Conventional.
                  </p>
                  <p>
                    Phir score banta hai:{" "}
                    <strong className="text-ink">
                      deals ki ginati × 2 + average discount + sab se zyada discount ka aadha
                    </strong>
                    . Ginati ko sab se zyada wazan is liye hai ke zyada jaghon par deal milna
                    roz-marra bachat mein aik bari deal se zyada kaam aata hai.
                  </p>
                  <p>
                    Upar wali table is se saada hai: saari listed deals gin kar sab se zyada deals
                    walay cards pehle, barabari par zyada discount wala aagay.
                  </p>
                </div>
              </div>
              <div className="rounded-3xl border border-emerald/30 bg-mint p-6">
                <h3 className="font-display text-2xl font-black text-pine">
                  Jo hum nahi batate — aur kyun
                </h3>
                <div className="mt-3 space-y-3 leading-relaxed text-ink/70">
                  <p>
                    Card ki fees aur eligibility bank se confirm karein — hum sirf deals ka data
                    dikhate hain. Annual fee, income ki shart ya credit limit hamare data mein
                    hai hi nahi, is liye hum woh invent nahi karte.
                  </p>
                  <p>
                    Deals banks ki official websites se check ki gayi hain, har deal ke saath cap,
                    din aur last-checked date likhi hoti hai. Deal khatam bhi ho sakti hai —
                    istemal se pehle bank ki website par confirm kar lein.
                  </p>
                  <p>
                    Card pasand aa jaye to use{" "}
                    <Link
                      href="/mere-cards"
                      className="font-black text-emerald underline underline-offset-4"
                    >
                      Mere Cards
                    </Link>{" "}
                    mein add kar lein — us ki deals har dafa aik jagah milengi, baghair card
                    number diye.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </section>
        <FaqSection faqs={[
          { q: "Pakistan mein discounts ke liye konsa bank card best hai?", a: "Ye aap ke kharchay par hai: restaurant deals mein premium cards (Visa Infinite, Mastercard World, Signature) aam tor par 40–50% tak off dete hain cap ke saath, jabke aam debit cards par 15–30% aam hai. Oopar 4 sawalon ka jawab dein — hum 1762 asal listed deals gin kar aap ke kharchay aur sheher ke hisaab se top cards tartib se dikhayein ge." },
          { q: "Debit card par bhi discount milta hai ya sirf credit par?", a: "Dono par milta hai. Meezan, HBL aur Easypaisa/JazzCash jaisay debit/wallet cards par bhi bohat si deals hain. Quiz mein debit select karein to sirf debit cards ki ranking aayegi." },
          { q: "Islamic bank card par deals hain?", a: "Haan — Meezan, Faysal, MCB Islamic, BankIslami aur Dubai Islamic Bank ki deals listed hain. Quiz mein Islamic preference select karne se sirf Islamic banks ke cards ranked aayein ge." },
          { q: "Card ki fees kitni hai?", a: "Fees aur eligibility hum invent nahi karte — ye bank se confirm karein. BachatCard sirf deals ka data dikhata hai: kitni deals, kitna discount, kis jagah." },
        ]} />
      </main>
      <SiteFooter />
    </>
  );
}
