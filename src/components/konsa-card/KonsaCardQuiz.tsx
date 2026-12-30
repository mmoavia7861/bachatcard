"use client";

/**
 * Konsa card loon? — 4 sawalon ka quiz, jawab sirf asal deals data se.
 *
 * Scoring formula (har card ke liye, sirf woh deals jo user ki pasand se
 * match karti hain — category + sheher + Debit/Credit + Islamic/Conventional):
 *
 *   score = (matching deals ki ginati × 2) + average discount % + (sab se zyada discount % ÷ 2)
 *
 * Ginati ko sab se zyada wazan diya gaya hai kyun ke zyada jaghon par deal
 * milna roz-marra bachat ke liye aik bari deal se zyada kaam aata hai.
 * Average aur max discount is ke baad farq wazeh karte hain.
 * Barabari (tie) par: zyada deals, phir zyada max discount, phir zyada average.
 *
 * Fees sirf wahan likhi hain jahan bank ki official website / SOC se
 * mili hain (src/lib/card-fees.ts); warna "bank se confirm karein".
 */

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Info,
  MapPin,
  Plus,
  RotateCcw,
  Sparkles,
  Trophy,
} from "lucide-react";
import { allOffers, type OfferView } from "@/lib/data";
import { cardFees, feeLabel } from "@/lib/card-fees";
import { usePrefs } from "@/lib/prefs";
import type { CityOption } from "@/components/mere-cards/MereCardsClient";

type CategoryKey = "sab" | "khana" | "shopping" | "travel" | "health" | "entertainment" | "grocery";
type CardTypeKey = "dono" | "Debit" | "Credit";
type BankTypeKey = "koi-farq-nahi" | "Islamic" | "Conventional";

const CATEGORY_OPTIONS: { key: CategoryKey; label: string; hint: string }[] = [
  { key: "khana", label: "Khana", hint: "Restaurants, cafes, fast food" },
  { key: "shopping", label: "Shopping", hint: "Kapray, brands, online" },
  { key: "travel", label: "Travel", hint: "Hotels, flights, safar" },
  { key: "health", label: "Health", hint: "Pharmacy, labs, clinics" },
  { key: "entertainment", label: "Entertainment", hint: "Cinema aur tafreeh" },
  { key: "grocery", label: "Grocery", hint: "Super markets" },
  { key: "sab", label: "Sab kuch", hint: "Har category ki deals ginain" },
];

const CATEGORY_PHRASE: Record<CategoryKey, string> = {
  sab: "Har category mein",
  khana: "Khane par",
  shopping: "Shopping par",
  travel: "Travel par",
  health: "Health par",
  entertainment: "Entertainment par",
  grocery: "Grocery par",
};

type Recommendation = {
  cardSlug: string;
  cardName: string;
  cardType: "Debit" | "Credit";
  bankSlug: string;
  bankName: string;
  bankType: string;
  dealCount: number;
  maxDiscount: number;
  avgDiscount: number;
  score: number;
};

function rankCards(
  offers: OfferView[],
  category: CategoryKey,
  city: string,
  cardType: CardTypeKey,
  bankType: BankTypeKey
): Recommendation[] {
  const byCard = new Map<string, Recommendation & { discountSum: number }>();

  for (const offer of offers) {
    if (category !== "sab" && offer.category.slug !== category) continue;
    if (
      city &&
      !offer.merchant.cities.includes("*") &&
      !offer.merchant.cities.includes(city)
    )
      continue;
    if (cardType !== "dono" && offer.card.type !== cardType) continue;
    if (bankType !== "koi-farq-nahi" && offer.bank.type !== bankType) continue;

    const existing = byCard.get(offer.cardSlug);
    if (existing) {
      existing.dealCount += 1;
      existing.discountSum += offer.discount;
      existing.maxDiscount = Math.max(existing.maxDiscount, offer.discount);
    } else {
      byCard.set(offer.cardSlug, {
        cardSlug: offer.cardSlug,
        cardName: offer.card.name,
        cardType: offer.card.type,
        bankSlug: offer.bank.slug,
        bankName: offer.bank.name,
        bankType: offer.bank.type,
        dealCount: 1,
        maxDiscount: offer.discount,
        avgDiscount: offer.discount,
        discountSum: offer.discount,
        score: 0,
      });
    }
  }

  return [...byCard.values()]
    .map(({ discountSum, ...rec }) => {
      const avgDiscount = Math.round(discountSum / rec.dealCount);
      return {
        ...rec,
        avgDiscount,
        score: rec.dealCount * 2 + avgDiscount + rec.maxDiscount / 2,
      };
    })
    .sort(
      (a, b) =>
        b.score - a.score ||
        b.dealCount - a.dealCount ||
        b.maxDiscount - a.maxDiscount ||
        b.avgDiscount - a.avgDiscount
    );
}

const offers = allOffers();

export default function KonsaCardQuiz({
  cityOptions,
}: {
  cityOptions: CityOption[];
}) {
  const { ready, myCards, toggleCard, city: savedCity } = usePrefs();

  const [category, setCategory] = useState<CategoryKey>("khana");
  const [city, setCity] = useState("");
  const [cardType, setCardType] = useState<CardTypeKey>("dono");
  const [bankType, setBankType] = useState<BankTypeKey>("koi-farq-nahi");
  const [submitted, setSubmitted] = useState<null | {
    category: CategoryKey;
    city: string;
    cardType: CardTypeKey;
    bankType: BankTypeKey;
  }>(null);

  const resultsRef = useRef<HTMLDivElement>(null);
  const [cityPrefilled, setCityPrefilled] = useState(false);

  // Mere Cards mein sheher save hai to quiz mein bhi wahi pehle se select
  // kar dein (adjust-state-during-render pattern — effect nahi).
  if (ready && !cityPrefilled) {
    setCityPrefilled(true);
    if (savedCity && cityOptions.some((c) => c.slug === savedCity)) {
      setCity(savedCity);
    }
  }

  const results = useMemo(
    () =>
      submitted
        ? rankCards(offers, submitted.category, submitted.city, submitted.cardType, submitted.bankType)
        : [],
    [submitted]
  );
  const topFive = results.slice(0, 5);
  const totalMatchingDeals = results.reduce((sum, r) => sum + r.dealCount, 0);
  const submittedCityName = submitted
    ? (cityOptions.find((c) => c.slug === submitted.city)?.name ?? null)
    : null;

  const submit = () => {
    setSubmitted({ category, city, cardType, bankType });
    requestAnimationFrame(() => {
      resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  /** Zero-result par aik click mein pasand wasee kar ke dobara ginain. */
  const widen = (patch: Partial<NonNullable<typeof submitted>>) => {
    if (!submitted) return;
    const next = { ...submitted, ...patch };
    setCategory(next.category);
    setCity(next.city);
    setCardType(next.cardType);
    setBankType(next.bankType);
    setSubmitted(next);
  };

  const chipClass = (active: boolean) =>
    `rounded-2xl border-2 px-4 py-3 text-left transition ${
      active
        ? "border-emerald bg-mint"
        : "border-sage bg-cream hover:border-emerald/60"
    }`;

  const selectClass =
    "w-full rounded-xl border border-sage bg-paper px-3.5 py-3 text-sm font-semibold text-ink outline-none transition focus:border-emerald";

  return (
    <div>
      <div
        data-reveal
        className="rounded-3xl border border-sage bg-paper p-5 shadow-[0_18px_40px_-24px_rgba(6,63,39,0.35)] sm:p-7"
      >
        {/* (a) kharcha kis par */}
        <fieldset>
          <legend className="font-display text-2xl font-black text-ink">
            1. Sab se zyada kharcha kis par hota hai?
          </legend>
          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
            {CATEGORY_OPTIONS.map((option) => (
              <button
                key={option.key}
                type="button"
                onClick={() => setCategory(option.key)}
                aria-pressed={category === option.key}
                className={chipClass(category === option.key)}
              >
                <span className="flex items-center justify-between gap-2 font-bold text-ink">
                  {option.label}
                  {category === option.key && (
                    <Check size={16} className="shrink-0 text-emerald" aria-hidden="true" />
                  )}
                </span>
                <span className="mt-0.5 block text-[13px] font-medium leading-snug text-ink/70">
                  {option.hint}
                </span>
              </button>
            ))}
          </div>
        </fieldset>

        {/* (b) sheher */}
        <div className="mt-8">
          <label htmlFor="quiz-city" className="font-display text-2xl font-black text-ink">
            2. Aap ka sheher konsa hai?
          </label>
          <p className="mt-1 text-sm font-medium text-ink/70">
            Deals usi sheher aur pura-Pakistan (online) wali ginain ge.
            {savedCity && city === savedCity ? " Aap ka save kiya sheher pehle se select hai." : ""}
          </p>
          <select
            id="quiz-city"
            className={`${selectClass} mt-3 max-w-md`}
            value={city}
            onChange={(e) => setCity(e.target.value)}
          >
            <option value="">Pura Pakistan / online — sheher ki qaid nahi</option>
            {cityOptions.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name} — {c.dealCount} deals is sheher mein
              </option>
            ))}
          </select>
        </div>

        {/* (c) debit ya credit */}
        <fieldset className="mt-8">
          <legend className="font-display text-2xl font-black text-ink">
            3. Debit card ya Credit card?
          </legend>
          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {(
              [
                { key: "Debit", label: "Debit", hint: "Account ke paisay se kharcha" },
                { key: "Credit", label: "Credit", hint: "Udhar par kharcha, baad mein bill" },
                { key: "dono", label: "Dono chalega", hint: "Jo zyada bachat de, wohi" },
              ] as { key: CardTypeKey; label: string; hint: string }[]
            ).map((option) => (
              <button
                key={option.key}
                type="button"
                onClick={() => setCardType(option.key)}
                aria-pressed={cardType === option.key}
                className={chipClass(cardType === option.key)}
              >
                <span className="flex items-center justify-between gap-2 font-bold text-ink">
                  {option.label}
                  {cardType === option.key && (
                    <Check size={16} className="shrink-0 text-emerald" aria-hidden="true" />
                  )}
                </span>
                <span className="mt-0.5 block text-[13px] font-medium leading-snug text-ink/70">
                  {option.hint}
                </span>
              </button>
            ))}
          </div>
        </fieldset>

        {/* (d) islamic ya conventional */}
        <fieldset className="mt-8">
          <legend className="font-display text-2xl font-black text-ink">
            4. Islamic bank ya Conventional?
          </legend>
          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {(
              [
                { key: "Islamic", label: "Islamic", hint: "Sirf Islamic banks ke cards" },
                { key: "Conventional", label: "Conventional", hint: "Sirf conventional banks ke cards" },
                { key: "koi-farq-nahi", label: "Koi farq nahi", hint: "Banks aur wallets, sab ginain" },
              ] as { key: BankTypeKey; label: string; hint: string }[]
            ).map((option) => (
              <button
                key={option.key}
                type="button"
                onClick={() => setBankType(option.key)}
                aria-pressed={bankType === option.key}
                className={chipClass(bankType === option.key)}
              >
                <span className="flex items-center justify-between gap-2 font-bold text-ink">
                  {option.label}
                  {bankType === option.key && (
                    <Check size={16} className="shrink-0 text-emerald" aria-hidden="true" />
                  )}
                </span>
                <span className="mt-0.5 block text-[13px] font-medium leading-snug text-ink/70">
                  {option.hint}
                </span>
              </button>
            ))}
          </div>
          <p className="mt-2.5 text-[13px] font-medium text-ink/70">
            Islamic ya Conventional chunein to Easypaisa/JazzCash jaisay wallets ginati se bahar ho
            jate hain — woh bank nahi hain.
          </p>
        </fieldset>

        <button
          type="button"
          onClick={submit}
          className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-pine px-7 py-4 text-base font-black text-cream shadow-lg shadow-pine/25 transition hover:bg-emerald sm:w-auto"
        >
          <Sparkles size={19} aria-hidden="true" />
          Mere liye card dhoondein
        </button>
        <p className="mt-3 flex items-start gap-2 text-sm font-medium leading-relaxed text-ink/70">
          <Info size={16} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" />
          Jahan bank ki official fee mili hai wahan result mein fee likhi hogi, warna bank se
          confirm karein. Koi card number nahi maanga jata.
        </p>
      </div>

      {/* ---------- results ---------- */}
      <div ref={resultsRef} className="scroll-mt-32">
        {submitted && (
          <section aria-labelledby="quiz-results" className="mt-10">
            <h2 id="quiz-results" className="flex items-center gap-2.5 font-display text-3xl font-black text-ink">
              <Trophy size={28} className="shrink-0 text-gold-deep" aria-hidden="true" />
              Aap ke liye top cards
            </h2>

            {results.length === 0 ? (
              <div className="mt-4 rounded-3xl border border-dashed border-sage bg-paper px-6 py-12 text-center">
                <p className="font-display text-2xl font-bold text-ink">
                  Is pasand par koi deal listed nahi mili
                </p>
                <p className="mx-auto mt-2 max-w-lg leading-relaxed text-ink/70">
                  {CATEGORY_PHRASE[submitted.category]}
                  {submittedCityName ? ` ${submittedCityName} mein` : ""}
                  {submitted.cardType !== "dono" ? ` ${submitted.cardType} cards par` : ""}
                  {submitted.bankType !== "koi-farq-nahi"
                    ? ` ${submitted.bankType} banks mein`
                    : ""}{" "}
                  abhi koi deal listed nahi hai — hum ginati barha kar nahi dikhate. Pasand thodi
                  wasee kar ke dekhein:
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                  {submitted.city && (
                    <button
                      type="button"
                      onClick={() => widen({ city: "" })}
                      className="rounded-full bg-pine px-5 py-2.5 text-sm font-bold text-cream transition hover:bg-emerald"
                    >
                      Pura Pakistan kar ke dekhein
                    </button>
                  )}
                  {submitted.category !== "sab" && (
                    <button
                      type="button"
                      onClick={() => widen({ category: "sab" })}
                      className="rounded-full bg-pine px-5 py-2.5 text-sm font-bold text-cream transition hover:bg-emerald"
                    >
                      Har category ginain
                    </button>
                  )}
                  {submitted.cardType !== "dono" && (
                    <button
                      type="button"
                      onClick={() => widen({ cardType: "dono" })}
                      className="rounded-full bg-pine px-5 py-2.5 text-sm font-bold text-cream transition hover:bg-emerald"
                    >
                      Debit + Credit dono ginain
                    </button>
                  )}
                  {submitted.bankType !== "koi-farq-nahi" && (
                    <button
                      type="button"
                      onClick={() => widen({ bankType: "koi-farq-nahi" })}
                      className="rounded-full bg-pine px-5 py-2.5 text-sm font-bold text-cream transition hover:bg-emerald"
                    >
                      Islamic + Conventional dono ginain
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <>
                <p className="mt-2 max-w-2xl text-lg leading-relaxed text-ink/70">
                  Aap ki pasand par kul{" "}
                  <strong className="text-ink">{totalMatchingDeals} deals</strong> mili,{" "}
                  <strong className="text-ink">{results.length} cards</strong> par
                  {submittedCityName ? (
                    <>
                      {" "}
                      — {submittedCityName} aur pura-Pakistan wali deals gin kar
                    </>
                  ) : null}
                  . Neeche sab se aagay walay {topFive.length} cards hain, deals ki ginati,
                  average aur sab se zyada discount ko mila kar tartib diye gaye.
                </p>

                <ol className="mt-6 space-y-4">
                  {topFive.map((rec, index) => {
                    const added = myCards.includes(rec.cardSlug);
                    return (
                      <li
                        key={rec.cardSlug}
                        className={`rounded-3xl border bg-paper p-5 sm:p-6 ${
                          index === 0
                            ? "border-gold shadow-[0_24px_48px_-24px_rgba(245,179,1,0.55)]"
                            : "border-sage"
                        }`}
                      >
                        <div className="flex flex-wrap items-start gap-4">
                          <span
                            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl font-display text-2xl font-black ${
                              index === 0 ? "bg-gold text-[#3a2a00]" : "bg-mint text-emerald"
                            }`}
                            aria-label={`Number ${index + 1}`}
                          >
                            {index + 1}
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="flex flex-wrap items-center gap-2 text-[12px] font-black uppercase tracking-[0.14em] text-gold-deep">
                              {rec.bankName} • {rec.bankType}
                              <span
                                className={`rounded-full px-2.5 py-0.5 text-[11px] normal-case tracking-normal ${
                                  rec.cardType === "Credit"
                                    ? "bg-pine text-gold"
                                    : "bg-sage/70 text-pine"
                                }`}
                              >
                                {rec.cardType}
                              </span>
                              {index === 0 && (
                                <span className="rounded-full bg-gold px-2.5 py-0.5 text-[11px] font-black normal-case tracking-normal text-[#3a2a00]">
                                  Sab se zyada bachat
                                </span>
                              )}
                            </p>
                            <h3 className="mt-1 font-display text-2xl font-black leading-tight text-ink">
                              {rec.cardName}
                            </h3>
                            <p className="mt-2 leading-relaxed text-ink/70">
                              {CATEGORY_PHRASE[submitted.category]}{" "}
                              <strong className="text-ink">{rec.dealCount} deals</strong>,{" "}
                              <strong className="text-ink">{rec.maxDiscount}% tak off</strong>,
                              average <strong className="text-ink">{rec.avgDiscount}% off</strong>
                              {submittedCityName ? (
                                <>
                                  {" "}
                                  — {submittedCityName} mein milti hain (pura-Pakistan wali deals
                                  shamil)
                                </>
                              ) : (
                                "."
                              )}
                            </p>
                            <p className="mt-1.5 text-sm font-bold text-pine">
                              {feeLabel(cardFees[rec.cardSlug])}
                              {cardFees[rec.cardSlug]?.eligibility ? (
                                <span className="font-semibold text-ink/60"> — eligibility: {cardFees[rec.cardSlug]?.eligibility}</span>
                              ) : null}
                            </p>
                            <div className="mt-4 flex flex-wrap gap-2.5">
                              <button
                                type="button"
                                onClick={() => toggleCard(rec.cardSlug)}
                                aria-pressed={added}
                                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-bold transition ${
                                  added
                                    ? "bg-mint text-emerald ring-1 ring-emerald"
                                    : "bg-pine text-cream hover:bg-emerald"
                                }`}
                              >
                                {added ? (
                                  <>
                                    <Check size={15} aria-hidden="true" /> Mere Cards mein hai —
                                    hatane ke liye dabayein
                                  </>
                                ) : (
                                  <>
                                    <Plus size={15} aria-hidden="true" /> Mere Cards mein add
                                    karein
                                  </>
                                )}
                              </button>
                              <Link
                                href={`/cards/${rec.cardSlug}`}
                                className="inline-flex items-center gap-1.5 rounded-full border border-sage px-4 py-2.5 text-sm font-bold text-emerald transition hover:border-emerald"
                              >
                                Is card ki saari deals{" "}
                                <ArrowRight size={15} aria-hidden="true" />
                              </Link>
                              <Link
                                href={`/banks/${rec.bankSlug}`}
                                className="inline-flex items-center gap-1.5 rounded-full border border-sage px-4 py-2.5 text-sm font-bold text-emerald transition hover:border-emerald"
                              >
                                {rec.bankName} ki saari deals{" "}
                                <ArrowRight size={15} aria-hidden="true" />
                              </Link>
                            </div>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ol>

                <p className="mt-5 flex items-start gap-2 rounded-2xl bg-mint px-4 py-3.5 text-sm font-medium leading-relaxed text-ink/70">
                  <MapPin size={16} className="mt-0.5 shrink-0 text-emerald" aria-hidden="true" />
                  <span>
                    Yeh tartib sirf listed deals ke data par hai — deals ki ginati, average
                    discount aur sab se zyada discount mila kar. Fee sirf wahan likhi hai jahan bank
                    ki official website se mili hai — baqi par bank se confirm karein. Card add karne ke
                    baad us ki deals{" "}
                    <Link href="/mere-cards" className="font-black text-emerald underline underline-offset-4">
                      Mere Cards
                    </Link>{" "}
                    mein milengi.
                  </span>
                </p>

                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-black text-emerald transition hover:gap-2.5"
                >
                  <RotateCcw size={15} aria-hidden="true" /> Jawab badal kar dobara ginain
                </button>
              </>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
