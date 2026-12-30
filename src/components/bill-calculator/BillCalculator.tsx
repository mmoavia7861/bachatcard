"use client";

/**
 * Bill Calculator — bill likhein, asal deals par rupee bachat gin kar
 * tartib se dikhayein (cap ke baad). Data client bundle se aata hai
 * (DealsExplorer wala hi tareeqa).
 *
 * Sachhai ke usool src/lib/bill-calculator.ts mein hain: cap maloom
 * na ho to "andaza", expired bahar, din match na ho to saaf note.
 */

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  CalendarClock,
  CalendarX2,
  Crown,
  Info,
  Search,
  Store,
  Wallet,
  X,
} from "lucide-react";
import MerchantAvatar from "@/components/MerchantAvatar";
import { usePrefs } from "@/lib/prefs";
import { cardFees, feeLabel } from "@/lib/card-fees";
import {
  allOffers,
  cards,
  categories,
  categoryBySlug,
  formatDate,
  formatRs,
  merchantBySlug,
  merchants,
} from "@/lib/data";
import {
  dayUrdu,
  rankOffers,
  type CalcOffer,
  type CalcResult,
} from "@/lib/bill-calculator";

const calcOffers: CalcOffer[] = allOffers().map((o) => ({
  id: o.id,
  merchantSlug: o.merchantSlug,
  merchantName: o.merchant.name,
  categorySlug: o.category.slug,
  bankSlug: o.bankSlug,
  bankName: o.bank.name,
  cardSlug: o.cardSlug,
  cardName: o.card.name,
  discount: o.discount,
  cap: o.cap,
  days: o.days,
  expiry: o.expiry,
}));

const merchantDealCounts = new Map<string, number>();
for (const o of calcOffers) {
  merchantDealCounts.set(o.merchantSlug, (merchantDealCounts.get(o.merchantSlug) ?? 0) + 1);
}
const searchableMerchants = merchants
  .filter((m) => (merchantDealCounts.get(m.slug) ?? 0) > 0)
  .sort((a, b) => a.name.localeCompare(b.name));

const PAGE = 15;

export default function BillCalculator() {
  const params = useSearchParams();
  const { ready, myCards } = usePrefs();

  const initialMerchant = params.get("merchant") ?? "";
  const [mode, setMode] = useState<"merchant" | "category">(
    initialMerchant ? "merchant" : "merchant"
  );
  const [merchantSlug, setMerchantSlug] = useState<string>(
    merchantBySlug(initialMerchant) ? initialMerchant : ""
  );
  const [merchantQuery, setMerchantQuery] = useState<string>(
    merchantBySlug(initialMerchant)?.name ?? ""
  );
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [categorySlug, setCategorySlug] = useState<string>(
    params.get("category") ?? "khana"
  );
  const [billText, setBillText] = useState<string>(params.get("bill") ?? "5000");
  const [onlyMine, setOnlyMine] = useState<boolean | null>(null);
  const [shownState, setShownState] = useState({ sig: "", count: PAGE });
  const dropdownRef = useRef<HTMLDivElement>(null);

  // "Sirf mere cards" default on — agar cards save hon. User badal de
  // to us ki pasand chalti hai (null = abhi default).
  const onlyMineEffective = onlyMine ?? (ready && myCards.length > 0);

  const bill = Math.max(0, Math.min(10_000_000, Number(billText.replace(/[^0-9]/g, "")) || 0));

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  // Filter badlay to list dobara pehle page se — effect ke baghair.
  const shownSig = `${mode}|${merchantSlug}|${categorySlug}|${bill}|${onlyMineEffective}`;
  const shown = shownState.sig === shownSig ? shownState.count : PAGE;
  const showMore = () =>
    setShownState({ sig: shownSig, count: shown + PAGE * 2 });

  const merchantMatches = useMemo(() => {
    const q = merchantQuery.trim().toLowerCase();
    if (!q) return searchableMerchants.slice(0, 8);
    return searchableMerchants
      .filter((m) => m.name.toLowerCase().includes(q))
      .slice(0, 8);
  }, [merchantQuery]);

  const myBankSlugs = useMemo(
    () => [...new Set(cards.filter((c) => myCards.includes(c.slug)).map((c) => c.bankSlug))],
    [myCards]
  );

  const results: CalcResult[] = useMemo(() => {
    if (bill <= 0) return [];
    let pool: CalcOffer[];
    if (mode === "merchant") {
      if (!merchantSlug) return [];
      pool = calcOffers.filter((o) => o.merchantSlug === merchantSlug);
    } else {
      pool = calcOffers.filter((o) => o.categorySlug === categorySlug);
    }
    const ranked = rankOffers(pool, bill, new Date(), myCards, myBankSlugs);
    return onlyMineEffective ? ranked.filter((r) => r.mine) : ranked;
  }, [mode, merchantSlug, categorySlug, bill, myCards, myBankSlugs, onlyMineEffective]);

  const best = results[0];
  const selectedMerchant = merchantSlug ? merchantBySlug(merchantSlug) : undefined;

  return (
    <div>
      {/* ---------- controls ---------- */}
      <div className="rounded-[28px] border border-sage bg-paper p-5 shadow-[0_18px_40px_-24px_rgba(6,63,39,0.35)] sm:p-8">
        <div
          className="inline-flex rounded-full border border-sage bg-cream p-1"
          role="tablist"
          aria-label="Calculator ka tareeqa"
        >
          {(
            [
              { key: "merchant", label: "Jagah chunein" },
              { key: "category", label: "Category chunein" },
            ] as const
          ).map((t) => (
            <button
              key={t.key}
              role="tab"
              aria-selected={mode === t.key}
              onClick={() => setMode(t.key)}
              className={`rounded-full px-4 py-2 text-sm font-black transition sm:px-5 ${
                mode === t.key ? "bg-pine text-cream" : "text-ink/65 hover:text-emerald"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {mode === "merchant" ? (
            <div ref={dropdownRef} className="relative">
              <label htmlFor="bc-merchant" className="text-sm font-black uppercase tracking-[0.12em] text-pine">
                Jagah / restaurant
              </label>
              <div className="mt-2 flex items-center gap-2 rounded-2xl border-2 border-sage bg-cream px-4 focus-within:border-emerald">
                <Search size={18} className="shrink-0 text-emerald" aria-hidden="true" />
                <input
                  id="bc-merchant"
                  type="text"
                  value={merchantQuery}
                  placeholder="Naam likhein, masalan Pizza Bake"
                  autoComplete="off"
                  onChange={(e) => {
                    setMerchantQuery(e.target.value);
                    setMerchantSlug("");
                    setDropdownOpen(true);
                  }}
                  onFocus={() => setDropdownOpen(true)}
                  className="w-full bg-transparent py-3.5 font-semibold text-ink outline-none placeholder:text-ink/40"
                />
                {merchantQuery && (
                  <button
                    type="button"
                    aria-label="Saaf karein"
                    onClick={() => {
                      setMerchantQuery("");
                      setMerchantSlug("");
                      setDropdownOpen(true);
                    }}
                    className="shrink-0 rounded-full p-1 text-ink/50 transition hover:bg-sage/60 hover:text-ink"
                  >
                    <X size={16} aria-hidden="true" />
                  </button>
                )}
              </div>
              {dropdownOpen && merchantMatches.length > 0 && (
                <ul className="absolute inset-x-0 top-full z-30 mt-2 max-h-72 overflow-y-auto rounded-2xl border border-sage bg-paper py-2 shadow-[0_24px_48px_-20px_rgba(6,63,39,0.45)]">
                  {merchantMatches.map((m) => (
                    <li key={m.slug}>
                      <button
                        type="button"
                        onClick={() => {
                          setMerchantSlug(m.slug);
                          setMerchantQuery(m.name);
                          setDropdownOpen(false);
                        }}
                        className="flex w-full items-center gap-3 px-4 py-2.5 text-left transition hover:bg-mint"
                      >
                        <MerchantAvatar
                          slug={m.slug}
                          name={m.name}
                          tone={categoryBySlug(m.categorySlug)?.tone ?? "bg-gold text-[#3a2a00]"}
                          size="sm"
                        />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-bold text-ink">{m.name}</span>
                          <span className="block text-[12px] font-semibold text-ink/55">
                            {categoryBySlug(m.categorySlug)?.name} • {merchantDealCounts.get(m.slug)} deals
                          </span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              {dropdownOpen && merchantQuery.trim() && merchantMatches.length === 0 && (
                <p className="absolute inset-x-0 top-full z-30 mt-2 rounded-2xl border border-sage bg-paper px-4 py-3 text-sm font-semibold text-ink/65 shadow-lg">
                  Is naam ki jagah listed nahi mili. Doosra naam try karein ya category chunein.
                </p>
              )}
            </div>
          ) : (
            <div>
              <label htmlFor="bc-category" className="text-sm font-black uppercase tracking-[0.12em] text-pine">
                Category
              </label>
              <select
                id="bc-category"
                value={categorySlug}
                onChange={(e) => setCategorySlug(e.target.value)}
                className="mt-2 w-full rounded-2xl border-2 border-sage bg-cream px-4 py-3.5 font-semibold text-ink outline-none focus:border-emerald"
              >
                {categories.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name} — {c.urdu}
                  </option>
                ))}
              </select>
              <p className="mt-2 text-[13px] font-semibold text-ink/55">
                Is category ki saari jaghon ki deals is bill par gin kar tartib dein ge.
              </p>
            </div>
          )}

          <div>
            <label htmlFor="bc-bill" className="text-sm font-black uppercase tracking-[0.12em] text-pine">
              Bill ki raqam (Rs.)
            </label>
            <input
              id="bc-bill"
              type="text"
              inputMode="numeric"
              value={billText}
              onChange={(e) => setBillText(e.target.value.replace(/[^0-9]/g, "").slice(0, 8))}
              placeholder="5000"
              className="mt-2 w-full rounded-2xl border-2 border-sage bg-cream px-4 py-3.5 font-display text-xl font-black text-ink outline-none focus:border-emerald"
            />
            <input
              type="range"
              min={500}
              max={50000}
              step={250}
              value={Math.min(Math.max(bill, 500), 50000)}
              onChange={(e) => setBillText(e.target.value)}
              aria-label="Bill ki raqam slider se chunein"
              className="mt-3 h-2 w-full cursor-pointer"
            />
            <div className="flex flex-wrap gap-2">
              {[1000, 2000, 5000, 10000, 25000].map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setBillText(String(v))}
                  className={`rounded-full px-3.5 py-1.5 text-[13px] font-black transition ${
                    bill === v
                      ? "bg-gold text-[#3a2a00]"
                      : "border border-sage bg-cream text-ink/65 hover:border-emerald hover:text-emerald"
                  }`}
                >
                  {formatRs(v)}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-sage/70 pt-5">
          <button
            type="button"
            role="switch"
            aria-checked={onlyMineEffective}
            onClick={() => setOnlyMine(!onlyMineEffective)}
            className="inline-flex items-center gap-2.5 font-bold text-ink"
          >
            <span
              className={`relative h-7 w-12 shrink-0 rounded-full transition ${
                onlyMineEffective ? "bg-emerald" : "bg-sage"
              }`}
            >
              <span
                className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${
                  onlyMineEffective ? "left-6" : "left-1"
                }`}
              />
            </span>
            <Wallet size={17} className="text-emerald" aria-hidden="true" />
            Sirf mere cards
          </button>
          {ready && myCards.length === 0 && (
            <p className="text-sm font-semibold text-ink/60">
              Abhi koi card save nahi —{" "}
              <Link href="/mere-cards" className="font-black text-emerald underline underline-offset-4">
                Mere Cards
              </Link>{" "}
              mein apne cards add karein, phir ye toggle sirf unhi ki deals dikhayega.
            </p>
          )}
          {ready && myCards.length > 0 && (
            <p className="text-sm font-semibold text-ink/60">
              Aap ke {myCards.length} save kiye huay card{myCards.length > 1 ? "s" : ""} par lagne
              wali deals.
            </p>
          )}
        </div>
      </div>

      {/* ---------- results ---------- */}
      <div className="mt-8" aria-live="polite">
        {bill <= 0 ? (
          <EmptyNote text="Bill ki raqam likhein, bachat khud gin kar aa jayegi." />
        ) : mode === "merchant" && !merchantSlug ? (
          <EmptyNote text="Oopar jagah ka naam likh kar list se chunein — phir us jagah ki saari deals is bill par gin kar tartib se aayein gi." />
        ) : results.length === 0 ? (
          <EmptyNote
            text={
              onlyMineEffective
                ? "Aap ke save kiye huay cards par yahan koi deal nahi mili. Toggle band karke saari deals dekhein."
                : "Yahan is waqt koi live deal listed nahi hai."
            }
          />
        ) : (
          <>
            <div className="grain relative overflow-hidden rounded-[28px] bg-pine px-6 py-7 text-cream sm:px-8">
              <p className="flex items-center gap-2 text-[12px] font-black uppercase tracking-[0.22em] text-gold">
                <Crown size={16} aria-hidden="true" /> Sab se zyada bachat
              </p>
              <p className="mt-3 font-display text-3xl font-black leading-tight sm:text-4xl">
                {formatRs(bill)} ke bill par{" "}
                <span className="text-gold">
                  {best.isEstimate ? "andazan " : ""}
                  {formatRs(best.saving)}
                </span>{" "}
                bachat
              </p>
              <p className="mt-2 text-cream/75">
                {mode === "category" && (
                  <>
                    <strong className="text-cream">{best.offer.merchantName}</strong> par{" "}
                  </>
                )}
                <strong className="text-cream">
                  {best.offer.bankName} {best.offer.cardName}
                </strong>{" "}
                ({best.offer.discount}% off) se sirf{" "}
                <strong className="text-cream">{formatRs(best.payable)}</strong> dene hain.
                {best.dayStatus.kind === "not-today" && (
                  <>
                    {" "}
                    <span className="font-bold text-gold">
                      Note: ye deal aaj nahi chalegi —{" "}
                      {best.dayStatus.validDays.map(dayUrdu).join(", ")} ko chalti hai.
                    </span>
                  </>
                )}
                {best.isEstimate && (
                  <> Cap bank ne nahi diya, is liye ye andaza hai — bank se confirm karein.</>
                )}
              </p>
            </div>

            <h2 className="mb-4 mt-10 font-display text-2xl font-black tracking-tight text-ink sm:text-3xl">
              {mode === "merchant" && selectedMerchant
                ? `${selectedMerchant.name} par ${formatRs(bill)} ke bill ki tartib`
                : `${categoryBySlug(categorySlug)?.name ?? ""} mein ${formatRs(bill)} ke bill ki tartib`}
              <span className="ml-2 text-base font-bold text-ink/60">
                {results.length} deals, zyada bachat pehle
              </span>
            </h2>

            <ol className="space-y-3">
              {results.slice(0, shown).map((r, i) => (
                <ResultRow key={r.offer.id} r={r} rank={i + 1} showMerchant={mode === "category"} />
              ))}
            </ol>

            {shown < results.length && (
              <div className="mt-6 text-center">
                <button
                  type="button"
                  onClick={showMore}
                  className="rounded-full border-2 border-pine px-7 py-3 font-black text-pine transition hover:bg-pine hover:text-cream"
                >
                  Aur deals dikhayein ({results.length - shown} baaki)
                </button>
              </div>
            )}

            <p className="mt-8 flex items-start gap-2 rounded-2xl border border-sage bg-mint/60 px-5 py-4 text-sm leading-relaxed text-ink/70">
              <Info size={17} className="mt-0.5 shrink-0 text-emerald" aria-hidden="true" />
              <span>
                Bachat bill × discount se gini gayi hai; jahan cap hai wahan cap se zyada nahi.
                Jahan &ldquo;andaza&rdquo; likha hai wahan bank ne cap nahi diya — asal bachat cap
                ki wajah se kam ho sakti hai, bank se confirm karein. Aaj chalne wali deals pehle
                hain; jo deal aaj nahi chalti us par saaf note laga hai. Aakhri discount payment ke
                waqt bank aur merchant hi confirm karte hain.
              </span>
            </p>
          </>
        )}
      </div>
    </div>
  );
}

function EmptyNote({ text }: { text: string }) {
  return (
    <div className="rounded-[28px] border border-dashed border-sage bg-paper px-6 py-10 text-center">
      <Store size={28} className="mx-auto text-emerald" aria-hidden="true" />
      <p className="mx-auto mt-3 max-w-md font-semibold leading-relaxed text-ink/65">{text}</p>
    </div>
  );
}

function ResultRow({
  r,
  rank,
  showMerchant,
}: {
  r: CalcResult;
  rank: number;
  showMerchant: boolean;
}) {
  const o = r.offer;
  const notToday = r.dayStatus.kind === "not-today";
  return (
    <li
      className={`flex items-start gap-3 rounded-3xl border bg-paper p-4 shadow-[0_10px_28px_-20px_rgba(6,63,39,0.4)] sm:items-center sm:gap-4 sm:p-5 ${
        rank === 1 ? "border-gold" : "border-sage"
      } ${notToday ? "opacity-75" : ""}`}
    >
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-display text-[15px] font-black ${
          rank === 1 ? "bg-gold text-[#3a2a00]" : "bg-mint text-pine"
        }`}
      >
        {rank}
      </span>
      {showMerchant && (
        <MerchantAvatar
          slug={o.merchantSlug}
          name={o.merchantName}
          tone={categoryBySlug(o.categorySlug)?.tone ?? "bg-gold text-[#3a2a00]"}
          size="md"
        />
      )}
      <div className="min-w-0 flex-1">
        <p className="font-bold leading-snug text-ink">
          {showMerchant && (
            <>
              <Link href={`/merchants/${o.merchantSlug}`} className="transition hover:text-emerald hover:underline">
                {o.merchantName}
              </Link>
              <span className="text-ink/40"> — </span>
            </>
          )}
          {o.bankName} <span className="font-semibold text-ink/60">{o.cardName}</span>
          {r.mine && (
            <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-emerald px-2 py-0.5 align-middle text-[10px] font-black uppercase tracking-wide text-white">
              Aap ke card par
            </span>
          )}
        </p>
        <p className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-[13px] font-semibold text-ink/60">
          <span className="font-black text-emerald">{o.discount}% off</span>
          <span>
            Cap: {o.cap !== null ? formatRs(o.cap) : "bank se confirm karein"}
            {r.capHit && <span className="text-clay"> (cap lag gaya)</span>}
          </span>
          <span>Din: {o.days}</span>
          {o.expiry && <span>Expiry: {formatDate(o.expiry)}</span>}
          <span>{feeLabel(cardFees[o.cardSlug])}</span>
        </p>
        {notToday && r.dayStatus.kind === "not-today" && (
          <p className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-clay/10 px-2.5 py-1 text-[12px] font-black text-clay">
            <CalendarX2 size={13} aria-hidden="true" />
            Aaj ye deal nahi chalegi — {r.dayStatus.validDays.map(dayUrdu).join(", ")} ko chalti hai
          </p>
        )}
        {r.dayStatus.kind === "unknown" && (
          <p className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-sage/50 px-2.5 py-1 text-[12px] font-black text-pine">
            <CalendarClock size={13} aria-hidden="true" />
            Din bank ne nahi diye — istemal se pehle confirm karein
          </p>
        )}
      </div>
      <div className="shrink-0 text-right">
        <p className={`font-display text-xl font-black sm:text-2xl ${rank === 1 ? "text-gold-deep" : "text-emerald"}`}>
          −{formatRs(r.saving)}
        </p>
        <p className="text-[12px] font-bold text-ink/55">
          {r.isEstimate ? "andaza bachat" : "bachat"} • dene hain {formatRs(r.payable)}
        </p>
      </div>
    </li>
  );
}
