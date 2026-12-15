"use client";

/**
 * Mere Cards — apne cards select karein, un ki deals aik jagah dekhein.
 *
 * Selection sirf card ke naam (slug) ki hai aur @/lib/prefs ke zariye
 * isi browser ke localStorage mein save hoti hai. Koi card number,
 * koi account, koi server data nahi.
 */

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  Check,
  ChevronDown,
  LocateFixed,
  MapPin,
  Search,
  ShieldCheck,
  Trash2,
  Wallet,
} from "lucide-react";
import OfferGrid from "@/components/OfferGrid";
import { allOffers } from "@/lib/data";
import { usePrefs } from "@/lib/prefs";
import { nearestCitySlug } from "@/lib/city-geo";

export type PickerCard = {
  slug: string;
  name: string;
  type: "Debit" | "Credit";
  dealCount: number;
  maxDiscount: number;
};

export type BankGroup = {
  slug: string;
  name: string;
  type: "Conventional" | "Islamic" | "Wallet";
  totalDeals: number;
  cards: PickerCard[];
};

export type CityOption = { slug: string; name: string; dealCount: number };

const PAGE_SIZE = 24;

// Offers client bundle se — server props mein bhejne se page bhari hota tha.
const offers = allOffers();

export default function MereCardsClient({
  bankGroups,
  cityOptions,
}: {
  bankGroups: BankGroup[];
  cityOptions: CityOption[];
}) {
  const {
    ready,
    myCards,
    toggleCard,
    setMyCards,
    city,
    setCity,
    onlyMyCity,
    setOnlyMyCity,
  } = usePrefs();

  const [query, setQuery] = useState("");
  const [openBanks, setOpenBanks] = useState<Set<string>>(
    () => new Set(bankGroups[0] ? [bankGroups[0].slug] : [])
  );
  const [visible, setVisible] = useState<{ key: string; count: number }>({
    key: "",
    count: PAGE_SIZE,
  });
  const [geoState, setGeoState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [geoMessage, setGeoMessage] = useState("");
  const [openedForSelection, setOpenedForSelection] = useState(false);

  /* ---------- derived data ---------- */

  const cardIndex = useMemo(() => {
    const map = new Map<string, PickerCard & { bankName: string; bankSlug: string }>();
    for (const group of bankGroups) {
      for (const card of group.cards) {
        map.set(card.slug, { ...card, bankName: group.name, bankSlug: group.slug });
      }
    }
    return map;
  }, [bankGroups]);

  // Sirf woh slugs ginain jo asal cards se milte hain (purani selection ho to bhi ginati sach rahe).
  const selectedSlugs = useMemo(
    () => myCards.filter((slug) => cardIndex.has(slug)),
    [myCards, cardIndex]
  );
  const selectedSet = useMemo(() => new Set(selectedSlugs), [selectedSlugs]);

  const cityName = cityOptions.find((c) => c.slug === city)?.name ?? null;
  const cityFilterActive = onlyMyCity && Boolean(city);

  const myOffersAll = useMemo(
    () =>
      offers
        .filter((o) => selectedSet.has(o.cardSlug))
        .sort((a, b) => b.discount - a.discount || (b.cap ?? 0) - (a.cap ?? 0)),
    [selectedSet]
  );

  const myOffers = useMemo(() => {
    if (!cityFilterActive) return myOffersAll;
    return myOffersAll.filter(
      (o) => o.merchant.cities.includes("*") || o.merchant.cities.includes(city as string)
    );
  }, [myOffersAll, cityFilterActive, city]);

  const perCardSummary = useMemo(
    () =>
      selectedSlugs
        .map((slug) => {
          const card = cardIndex.get(slug)!;
          const list = myOffers.filter((o) => o.cardSlug === slug);
          return {
            ...card,
            shownDeals: list.length,
            shownMax: list.reduce((m, o) => Math.max(m, o.discount), 0),
          };
        })
        .sort((a, b) => b.shownDeals - a.shownDeals || b.shownMax - a.shownMax),
    [selectedSlugs, cardIndex, myOffers]
  );

  /* ---------- search / grouping ---------- */

  const q = query.trim().toLowerCase();
  const visibleGroups = useMemo(() => {
    if (!q) return bankGroups;
    return bankGroups
      .map((group) => {
        const bankMatches = group.name.toLowerCase().includes(q);
        const cards = bankMatches
          ? group.cards
          : group.cards.filter((c) => c.name.toLowerCase().includes(q));
        return { ...group, cards };
      })
      .filter((group) => group.cards.length > 0);
  }, [bankGroups, q]);

  // Pehli dafa selection load ho to un banks ko khol dein jin ke cards select
  // hain (React ka adjust-state-during-render pattern — effect nahi).
  if (ready && !openedForSelection) {
    setOpenedForSelection(true);
    if (selectedSlugs.length) {
      setOpenBanks((prev) => {
        const next = new Set(prev);
        for (const group of bankGroups) {
          if (group.cards.some((c) => selectedSet.has(c.slug))) next.add(group.slug);
        }
        return next;
      });
    }
  }

  // Deals ki list badle to "aur dikhayein" ginati dobara shuru — key badalne
  // par count khud PAGE_SIZE par wapas aa jata hai (effect ki zaroorat nahi).
  const visibleKey = `${selectedSlugs.join(",")}|${cityFilterActive}|${city ?? ""}`;
  const visibleCount = visible.key === visibleKey ? visible.count : PAGE_SIZE;
  const showMore = () =>
    setVisible({ key: visibleKey, count: visibleCount + PAGE_SIZE });

  const toggleBank = (slug: string) =>
    setOpenBanks((prev) => {
      const next = new Set(prev);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      return next;
    });

  /* ---------- geolocation ---------- */

  const findMyCity = () => {
    if (!("geolocation" in navigator)) {
      setGeoState("error");
      setGeoMessage(
        "Is browser mein location ki sahulat nahi hai — koi baat nahi, sheher neeche wali list se khud chun lein."
      );
      return;
    }
    setGeoState("loading");
    setGeoMessage("Aap ka sheher dhoond rahe hain…");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const slug = nearestCitySlug(pos.coords.latitude, pos.coords.longitude);
        const found = cityOptions.find((c) => c.slug === slug);
        if (slug && found) {
          setCity(slug);
          setGeoState("done");
          setGeoMessage(
            `Aap ka qareebi sheher ${found.name} lagta hai — select kar diya hai. Ghalat ho to list se badal lein.`
          );
        } else {
          setGeoState("error");
          setGeoMessage(
            "Aap ka sheher hamari list ke qareeb nahi mila — neeche wali list se khud chun lein."
          );
        }
      },
      () => {
        setGeoState("error");
        setGeoMessage(
          "Location ki ijazat nahi mili — koi baat nahi, sheher neeche wali list se khud chun lein. Location kahin save nahi hoti."
        );
      },
      { timeout: 10000, maximumAge: 300000 }
    );
  };

  const selectClass =
    "w-full rounded-xl border border-sage bg-paper px-3.5 py-3 text-sm font-semibold text-ink outline-none transition focus:border-emerald";

  return (
    <div>
      {/* ---------- trust note ---------- */}
      <div
        data-reveal
        className="flex items-start gap-3 rounded-3xl border border-emerald/30 bg-mint p-5 sm:p-6"
      >
        <ShieldCheck size={26} className="mt-0.5 shrink-0 text-emerald" aria-hidden="true" />
        <div className="min-w-0">
          <p className="font-display text-xl font-black text-pine">Koi card number nahi chahiye</p>
          <p className="mt-1 leading-relaxed text-ink/70">
            Koi card number nahi, sirf card ka naam — selection isi phone/browser mein save hoti
            hai, account ki zaroorat nahi. Hum aap ka data kahin nahi bhejte.
          </p>
        </div>
      </div>

      {/* ---------- sheher / qareeb ki deals ---------- */}
      <section
        data-reveal
        aria-labelledby="mera-sheher"
        className="mt-6 rounded-3xl border border-sage bg-paper p-5 shadow-[0_18px_40px_-24px_rgba(6,63,39,0.35)] sm:p-6"
      >
        <h2 id="mera-sheher" className="flex items-center gap-2 font-display text-2xl font-black text-ink">
          <MapPin size={22} className="shrink-0 text-emerald" aria-hidden="true" />
          Mera sheher — qareeb ki deals
        </h2>
        <p className="mt-1.5 leading-relaxed text-ink/60">
          Sheher select karein to deals usi sheher (aur pura-Pakistan wali online deals) tak
          mehdood kar sakte hain. Har sheher ke saath us ki listed deals ki asal ginati likhi hai.
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
          <div>
            <label htmlFor="mere-cards-city" className="text-sm font-bold text-ink">
              Sheher chunein
            </label>
            <select
              id="mere-cards-city"
              className={`${selectClass} mt-1.5`}
              value={city ?? ""}
              onChange={(e) => {
                setCity(e.target.value || null);
                setGeoState("idle");
                setGeoMessage("");
              }}
            >
              <option value="">Sheher select nahi kiya</option>
              {cityOptions.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name} — {c.dealCount} deals is sheher mein
                </option>
              ))}
            </select>
          </div>
          <button
            type="button"
            onClick={findMyCity}
            disabled={geoState === "loading"}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-pine px-5 py-3 text-sm font-bold text-cream transition hover:bg-emerald disabled:cursor-wait disabled:opacity-60"
          >
            <LocateFixed size={17} aria-hidden="true" />
            {geoState === "loading" ? "Dhoond rahe hain…" : "Meri location se sheher dhoondein"}
          </button>
        </div>

        {geoMessage && (
          <p
            role="status"
            className={`mt-3 rounded-xl px-4 py-3 text-sm font-semibold ${
              geoState === "error" ? "bg-clay/10 text-clay" : "bg-mint text-emerald"
            }`}
          >
            {geoMessage}
          </p>
        )}

        <label className="mt-4 flex cursor-pointer items-center justify-between gap-4 rounded-2xl border border-sage bg-cream px-4 py-3.5">
          <span className="min-w-0">
            <span className="block font-bold text-ink">Sirf mere sheher ki deals</span>
            <span className="block text-sm text-ink/55">
              {cityName
                ? `On ho to neeche sirf ${cityName} aur pura-Pakistan wali deals dikhengi.`
                : "Pehle upar se sheher select karein, phir yeh on karein."}
            </span>
          </span>
          <input
            type="checkbox"
            checked={onlyMyCity}
            onChange={(e) => setOnlyMyCity(e.target.checked)}
            className="h-6 w-6 shrink-0 accent-[#0b6b3a]"
            aria-label="Sirf mere sheher ki deals"
          />
        </label>
      </section>

      {/* ---------- card picker ---------- */}
      <section data-reveal aria-labelledby="cards-chunein" className="mt-10">
        <h2 id="cards-chunein" className="font-display text-3xl font-black text-ink">
          Apne cards chunein
        </h2>
        <p className="mt-1.5 max-w-2xl leading-relaxed text-ink/60">
          {bankGroups.length} banks aur wallets ke cards neeche bank ke hisaab se diye gaye hain.
          Har card ke saath us par listed deals ki asal ginati hai — jo card aap ke paas hai, us
          par tick kar dein.
        </p>

        <div className="mt-5 flex items-center gap-2 rounded-2xl border-2 border-sage bg-paper p-2 focus-within:border-emerald">
          <Search size={20} className="ml-2 shrink-0 text-emerald" aria-hidden="true" />
          <label htmlFor="card-search" className="sr-only">
            Bank ya card ka naam dhoondein
          </label>
          <input
            id="card-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Bank ya card likhein… masalan Meezan, HBL Debit"
            className="min-w-0 flex-1 bg-transparent text-[15px] font-medium text-ink outline-none placeholder:text-ink/40"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="shrink-0 rounded-xl bg-mint px-4 py-2.5 text-sm font-bold text-emerald"
            >
              Saaf karein
            </button>
          )}
        </div>

        <div className="mt-5 space-y-3">
          {visibleGroups.length === 0 && (
            <div className="rounded-3xl border border-dashed border-sage bg-paper px-6 py-12 text-center">
              <p className="font-display text-2xl font-bold text-ink">Koi card nahi mila</p>
              <p className="mx-auto mt-2 max-w-md text-ink/60">
                “{query}” se koi bank ya card match nahi hua. Naam ki spelling check kar ke dobara
                likhein, ya search saaf kar ke saari list dekhein.
              </p>
            </div>
          )}

          {visibleGroups.map((group) => {
            const selectedInBank = group.cards.filter((c) => selectedSet.has(c.slug)).length;
            const isOpen = q ? true : openBanks.has(group.slug);
            return (
              <div
                key={group.slug}
                className="overflow-hidden rounded-3xl border border-sage bg-paper"
              >
                <button
                  type="button"
                  onClick={() => toggleBank(group.slug)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center gap-3 px-5 py-4 text-left transition hover:bg-cream"
                >
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="font-display text-xl font-black text-ink">{group.name}</span>
                      <span className="rounded-full bg-mint px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wide text-emerald">
                        {group.type}
                      </span>
                      {selectedInBank > 0 && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-gold px-2.5 py-0.5 text-[11px] font-black text-[#3a2a00]">
                          <Check size={12} aria-hidden="true" /> {selectedInBank} select
                        </span>
                      )}
                    </span>
                    <span className="mt-0.5 block text-sm font-medium text-ink/55">
                      {group.cards.length} cards • {group.totalDeals} deals listed
                    </span>
                  </span>
                  <ChevronDown
                    size={20}
                    aria-hidden="true"
                    className={`shrink-0 text-emerald transition-transform ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>

                {isOpen && (
                  <ul className="space-y-2 border-t border-sage/70 px-3 py-3 sm:px-4">
                    {group.cards.length === 0 && (
                      <li className="px-2 py-2 text-sm font-medium text-ink/55">
                        Is bank ke cards abhi listed nahi hain.
                      </li>
                    )}
                    {group.cards.map((card) => {
                      const checked = selectedSet.has(card.slug);
                      return (
                        <li key={card.slug}>
                          <label
                            className={`flex cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 transition ${
                              checked
                                ? "border-emerald bg-mint"
                                : "border-sage bg-cream hover:border-emerald/60"
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleCard(card.slug)}
                              className="h-5 w-5 shrink-0 accent-[#0b6b3a]"
                              aria-label={`${group.name} ${card.name} select karein`}
                            />
                            <span className="min-w-0 flex-1 font-semibold leading-snug text-ink">
                              {card.name}{card.name === "Select Cards" ? " (bank ke muntakhib cards)" : ""}
                            </span>
                            <span
                              className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-black uppercase tracking-wide ${
                                card.type === "Credit"
                                  ? "bg-pine text-gold"
                                  : "bg-sage/70 text-pine"
                              }`}
                            >
                              {card.type}
                            </span>
                            <span className="hidden shrink-0 text-sm font-bold text-emerald sm:block">
                              {card.dealCount > 0
                                ? `${card.dealCount} deals`
                                : "deals listed nahi"}
                            </span>
                          </label>
                          <span className="mt-1 block pl-12 text-[13px] font-semibold text-emerald sm:hidden">
                            {card.dealCount > 0
                              ? `${card.dealCount} deals listed`
                              : "Abhi deals listed nahi"}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ---------- personalized deals ---------- */}
      <section id="meri-deals" aria-labelledby="meri-deals-heading" className="mt-12 scroll-mt-32">
        <h2 id="meri-deals-heading" className="font-display text-3xl font-black text-ink">
          Aap ke cards ki deals
        </h2>

        {!ready ? (
          <p className="mt-4 rounded-3xl border border-dashed border-sage bg-paper px-6 py-12 text-center font-semibold text-ink/55">
            Aap ki selection load ho rahi hai…
          </p>
        ) : selectedSlugs.length === 0 ? (
          <div className="mt-4 rounded-3xl border border-dashed border-sage bg-paper px-6 py-12 text-center">
            <Wallet size={36} className="mx-auto text-emerald" aria-hidden="true" />
            <p className="mt-3 font-display text-2xl font-bold text-ink">
              Abhi koi card select nahi kiya
            </p>
            <p className="mx-auto mt-2 max-w-lg leading-relaxed text-ink/60">
              Upar apne bank ko khol kar apne card par tick karein — masalan “HBL Debit” ya
              “Meezan Debit”. Phir yahan sirf unhi cards ki deals dikhengi, sab se zyada discount
              wali sab se pehle. Selection isi browser mein save rahegi, agli dafa bhi milegi.
            </p>
            <p className="mt-4 text-sm font-semibold text-ink/55">
              Card lene ka soch rahe hain?{" "}
              <Link href="/konsa-card" className="font-black text-emerald underline underline-offset-4">
                Konsa card loon? — data se jawab dekhein
              </Link>
            </p>
          </div>
        ) : (
          <>
            <p className="mt-2 max-w-2xl text-lg leading-relaxed text-ink/70">
              Aap ke <strong className="text-ink">{selectedSlugs.length} cards</strong> par{" "}
              <strong className="text-ink">{myOffers.length} deals</strong> listed hain
              {cityFilterActive && cityName
                ? ` — sirf ${cityName} aur pura-Pakistan wali deals (kul ${myOffersAll.length} mein se).`
                : " — sab se zyada discount wali sab se pehle."}
            </p>

            {onlyMyCity && !city && (
              <p className="mt-3 rounded-xl bg-gold/20 px-4 py-3 text-sm font-semibold text-ink/75">
                “Sirf mere sheher ki deals” on hai lekin sheher select nahi kiya — upar se sheher
                chunein, tab tak saari deals dikhai ja rahi hain.
              </p>
            )}

            {/* per-card summary */}
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {perCardSummary.map((card) => (
                <li
                  key={card.slug}
                  className="rounded-3xl border border-sage bg-paper p-4"
                >
                  <p className="text-[12px] font-black uppercase tracking-[0.14em] text-gold-deep">
                    {card.bankName} • {card.type}
                  </p>
                  <p className="mt-1 font-display text-lg font-bold leading-snug text-ink">
                    <Link href={`/cards/${card.slug}`} className="transition hover:text-emerald hover:underline">
                      {card.name}
                    </Link>
                  </p>
                  <p className="mt-2 flex flex-wrap gap-2 text-[13px] font-bold">
                    {card.shownDeals > 0 ? (
                      <>
                        <span className="rounded-full bg-mint px-3 py-1 text-emerald">
                          {card.shownDeals} deals
                          {cityFilterActive ? " is sheher mein" : ""}
                        </span>
                        <span className="rounded-full bg-gold px-3 py-1 text-[#3a2a00]">
                          {card.shownMax}% tak off
                        </span>
                      </>
                    ) : (
                      <span className="rounded-full bg-sage/60 px-3 py-1 text-ink/60">
                        {cityFilterActive && card.dealCount > 0
                          ? `Is sheher mein deals nahi (kul ${card.dealCount} deals hain)`
                          : "Abhi koi deal listed nahi"}
                      </span>
                    )}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              {myOffers.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-sage bg-paper px-6 py-12 text-center">
                  <p className="font-display text-2xl font-bold text-ink">
                    {cityFilterActive
                      ? `${cityName} mein aap ke cards ki koi deal listed nahi`
                      : "Aap ke select kiye cards par abhi deals listed nahi"}
                  </p>
                  <p className="mx-auto mt-2 max-w-md leading-relaxed text-ink/60">
                    {cityFilterActive
                      ? "“Sirf mere sheher ki deals” band kar ke dekhein — doosre shehron ya online deals mil sakti hain. Hum ginati barha kar nahi dikhate."
                      : "Jab bank ki website par in cards ki asal offer aayegi, yahin cap aur din ke saath nazar aayegi."}
                  </p>
                  {cityFilterActive && (
                    <button
                      type="button"
                      onClick={() => setOnlyMyCity(false)}
                      className="mt-4 rounded-full bg-pine px-5 py-2.5 text-sm font-bold text-cream transition hover:bg-emerald"
                    >
                      Saari deals dikhayein
                    </button>
                  )}
                </div>
              ) : (
                <>
                  <OfferGrid offerIds={myOffers.slice(0, visibleCount).map((o) => o.id)} initial={visibleCount} />
                  {visibleCount < myOffers.length && (
                    <div className="mt-6 text-center">
                      <button
                        type="button"
                        onClick={showMore}
                        className="rounded-full bg-pine px-6 py-3 text-sm font-bold text-cream transition hover:bg-emerald"
                      >
                        Aur deals dikhayein ({myOffers.length - visibleCount} baqi)
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </>
        )}
      </section>

      {/* ---------- sticky summary bar ---------- */}
      <div className="sticky bottom-4 z-40 mt-10">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-3xl bg-pine px-5 py-4 text-cream shadow-[0_24px_48px_-20px_rgba(6,63,39,0.65)]">
          <p className="min-w-0 flex-1 text-[15px] font-semibold leading-snug">
            {ready && selectedSlugs.length > 0 ? (
              <>
                <span className="font-display text-xl font-black text-gold">
                  {selectedSlugs.length} cards
                </span>{" "}
                select kiye — {myOffers.length} deals
                {cityFilterActive && cityName ? ` (${cityName})` : ""} neeche hain
              </>
            ) : (
              "Upar se apne cards select karein — deals yahin ginati ke saath nazar aayengi"
            )}
          </p>
          {ready && selectedSlugs.length > 0 && (
            <>
              <a
                href="#meri-deals"
                className="inline-flex items-center gap-1.5 rounded-full bg-gold px-4 py-2.5 text-sm font-black text-[#3a2a00] transition hover:brightness-105"
              >
                Deals dekhein <ArrowDown size={15} aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => setMyCards([])}
                className="inline-flex items-center gap-1.5 rounded-full border border-cream/40 px-4 py-2.5 text-sm font-bold text-cream transition hover:border-gold hover:text-gold"
              >
                <Trash2 size={15} aria-hidden="true" /> Saaf karein
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
