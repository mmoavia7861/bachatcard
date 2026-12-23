"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { LocateFixed, MapPin, Search, SlidersHorizontal } from "lucide-react";
import DealCard from "@/components/DealCard";
import {
  allOffers,
  banks,
  categories,
  cities,
  cityBySlug,
  merchantCitiesLabel,
  offerToDeal,
} from "@/lib/data";

// Data client bundle se aata hai — server se 1676 offers props mein bhejne
// se page bohat bhari ho jata tha.
const offers = allOffers();
const PAGE_SIZE = 24;
import { usePrefs } from "@/lib/prefs";
import { nearestCitySlug } from "@/lib/city-geo";

type SortKey = "discount" | "cap" | "expiry";

export default function DealsExplorer() {
  const params = useSearchParams();
  const prefs = usePrefs();
  const [query, setQuery] = useState((params.get("q") ?? "").slice(0, 100));
  const [category, setCategory] = useState(params.get("category") ?? "sab");
  const [bank, setBank] = useState(params.get("bank") ?? "sab");
  const [sort, setSort] = useState<SortKey>("discount");
  const [geoMsg, setGeoMsg] = useState("");
  // city === null matlab user ne abhi khud nahi chuna — phir saved sheher
  // (agar "sirf mere sheher" on hai) khud lag jata hai. URL param sab par bhaari hai.
  const [cityChoice, setCityChoice] = useState<string | null>(
    params.get("city")
  );
  const city =
    cityChoice ??
    (prefs.ready && prefs.onlyMyCity && prefs.city ? prefs.city : "sab");
  const setCity = setCityChoice;

  const pickCity = (slug: string) => {
    setCity(slug);
    if (slug !== "sab") prefs.setCity(slug);
  };

  const toggleOnlyMyCity = (on: boolean) => {
    prefs.setOnlyMyCity(on);
    if (on && prefs.city) setCity(prefs.city);
    if (!on) setCity("sab");
  };

  const locateMe = () => {
    setGeoMsg("");
    if (!("geolocation" in navigator)) {
      setGeoMsg("Is browser mein location ki sahulat nahi hai — sheher khud select kar lein.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const slug = nearestCitySlug(pos.coords.latitude, pos.coords.longitude);
        if (!slug) {
          setGeoMsg("Aap ke qareeb hamari list ka koi sheher nahi mila — sheher khud select kar lein.");
          return;
        }
        prefs.setCity(slug);
        prefs.setOnlyMyCity(true);
            setCity(slug);
        setGeoMsg(`Sab se qareeb sheher: ${cityBySlug(slug)?.name}. Sirf wahan ki deals dikha rahe hain.`);
      },
      () => setGeoMsg("Location ki ijazat nahi mili — sheher khud select kar lein, koi baat nahi."),
      { timeout: 8000 }
    );
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = offers.filter((o) => {
      if (category !== "sab" && o.category.slug !== category) return false;
      if (bank !== "sab" && o.bank.slug !== bank) return false;
      if (
        city !== "sab" &&
        !o.merchant.cities.includes("*") &&
        !o.merchant.cities.includes(city)
      )
        return false;
      if (q) {
        const haystack =
          `${o.merchant.name} ${o.bank.name} ${o.bank.short} ${o.card.name} ${o.category.name} ${merchantCitiesLabel(o.merchant)}`.toLowerCase();
        if (!q.split(/\s+/).every((w) => haystack.includes(w))) return false;
      }
      return true;
    });
    return [...list].sort((a, b) => {
      if (sort === "cap") return (b.cap ?? 0) - (a.cap ?? 0) || b.discount - a.discount;
      if (sort === "expiry") return (a.expiry ?? "9999").localeCompare(b.expiry ?? "9999");
      return b.discount - a.discount || (b.cap ?? 0) - (a.cap ?? 0);
    });
  }, [query, category, city, bank, sort]);

  // Pagination filter badalne par khud reset: visible sirf usi filter-set
  // ke liye hai jis par "aur dikhayein" dabaya gaya tha.
  const filterKey = [query, category, city, bank, sort].join("|");
  const [page, setPage] = useState<{ key: string; count: number }>({
    key: filterKey,
    count: PAGE_SIZE,
  });
  const visible = page.key === filterKey ? page.count : PAGE_SIZE;
  const showMore = () =>
    setPage({ key: filterKey, count: visible + PAGE_SIZE });

  const citySplit =
    city !== "sab"
      ? {
          local: filtered.filter((o) => !o.merchant.cities.includes("*")).length,
          nationwide: filtered.filter((o) => o.merchant.cities.includes("*")).length,
        }
      : null;

  const selectClass =
    "w-full rounded-xl border border-sage bg-paper px-3.5 py-3 text-sm font-semibold text-ink outline-none transition focus:border-emerald";

  return (
    <div>
      {/* search + filters */}
      <div className="rounded-3xl border border-sage bg-paper p-4 shadow-[0_18px_40px_-24px_rgba(6,63,39,0.35)] sm:p-5">
        <div className="flex items-center gap-2 rounded-2xl border-2 border-sage bg-cream p-2 focus-within:border-emerald">
          <Search size={20} className="ml-2 shrink-0 text-emerald" aria-hidden="true" />
          <label htmlFor="deals-search" className="sr-only">
            Restaurant, bank ya city dhoondein
          </label>
          <input
            id="deals-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Restaurant, bank ya city likhein… masalan Kababjees"
            className="min-w-0 flex-1 bg-transparent text-[15px] font-medium text-ink outline-none placeholder:text-ink/70"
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

        <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <label className="block">
            <span className="mb-1.5 block text-[12px] font-black uppercase tracking-wide text-ink/70">
              Category
            </span>
            <select value={category} onChange={(e) => setCategory(e.target.value)} className={selectClass}>
              <option value="sab">Sab categories</option>
              {categories.map((c) => (
                <option key={c.slug} value={c.slug}>{c.name}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-[12px] font-black uppercase tracking-wide text-ink/70">
              City
            </span>
            <select value={city} onChange={(e) => pickCity(e.target.value)} className={selectClass}>
              <option value="sab">Sab cities</option>
              {cities.map((c) => (
                <option key={c.slug} value={c.slug}>{c.name}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-[12px] font-black uppercase tracking-wide text-ink/70">
              Bank
            </span>
            <select value={bank} onChange={(e) => setBank(e.target.value)} className={selectClass}>
              <option value="sab">Sab banks</option>
              {banks.map((b) => (
                <option key={b.slug} value={b.slug}>{b.name}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-1.5 flex items-center gap-1 text-[12px] font-black uppercase tracking-wide text-ink/70">
              <SlidersHorizontal size={13} aria-hidden="true" /> Tartib
            </span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className={selectClass}
            >
              <option value="discount">Sab se zyada % off</option>
              <option value="cap">Sab se zyada cap (Rs.)</option>
              <option value="expiry">Expiry qareeb pehle</option>
            </select>
          </label>
        </div>

        {/* qareeb ki deals: saved sheher + location */}
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3 rounded-2xl bg-mint/70 px-4 py-3">
          <span className="flex items-center gap-1.5 text-sm font-bold text-pine">
            <MapPin size={16} className="text-emerald" aria-hidden="true" />
            {prefs.ready && prefs.city
              ? `Mera sheher: ${cityBySlug(prefs.city)?.name}`
              : "Qareeb ki deals"}
          </span>
          <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-ink/75">
            <input
              type="checkbox"
              checked={prefs.onlyMyCity}
              disabled={!prefs.city}
              onChange={(e) => toggleOnlyMyCity(e.target.checked)}
              className="h-4 w-4 accent-[#0b6b3a]"
            />
            Sirf mere sheher ki deals
          </label>
          <button
            type="button"
            onClick={locateMe}
            className="inline-flex items-center gap-1.5 rounded-full border border-emerald/40 bg-paper px-4 py-1.5 text-sm font-bold text-emerald transition hover:border-emerald"
          >
            <LocateFixed size={15} aria-hidden="true" />
            Meri location se dhoondein
          </button>
          {!prefs.city && (
            <span className="text-[13px] text-ink/70">
              Sheher oopar se select karein ya location dein — phir deals sirf wahan ki dikhein gi.
            </span>
          )}
          {geoMsg && (
            <span role="status" className="basis-full text-[13px] font-semibold text-pine">
              {geoMsg}
            </span>
          )}
        </div>

        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Category shortcuts">
          <button
            type="button"
            onClick={() => setCategory("sab")}
            className={
              category === "sab"
                ? "rounded-full bg-pine px-4 py-2 text-sm font-bold text-cream"
                : "rounded-full border border-sage px-4 py-2 text-sm font-semibold text-ink/70 transition hover:border-emerald hover:text-emerald"
            }
          >
            Sab Deals
          </button>
          {categories.map((c) => (
            <button
              key={c.slug}
              type="button"
              onClick={() => setCategory(c.slug)}
              className={
                category === c.slug
                  ? "rounded-full bg-pine px-4 py-2 text-sm font-bold text-cream"
                  : "rounded-full border border-sage px-4 py-2 text-sm font-semibold text-ink/70 transition hover:border-emerald hover:text-emerald"
              }
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-6 text-sm font-semibold text-ink/70" role="status">
        {citySplit
          ? `${citySplit.local} deals ${cityBySlug(city)?.name} mein + ${citySplit.nationwide} pura Pakistan mein milne wali deals`
          : `${filtered.length} deals mili`}{" "}
        {query && (
          <>
            {" "}— “<span className="text-emerald">{query}</span>” ke liye
          </>
        )}
        . Har deal par cap, din aur last-checked date saaf likhi hai.
      </p>

      {filtered.length ? (
        <>
          <div className="mt-5 grid gap-5 lg:grid-cols-2">
            {filtered.slice(0, visible).map((o) => (
              <DealCard key={o.id} deal={offerToDeal(o)} headingLevel={2} />
            ))}
          </div>
          {visible < filtered.length && (
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={showMore}
                className="inline-flex rounded-full border-2 border-pine px-7 py-3 font-bold text-pine transition hover:bg-pine hover:text-cream"
              >
                Aur deals dikhayein ({filtered.length - visible} baaki)
              </button>
              <p className="mt-2 text-sm font-semibold text-ink/70">
                {Math.min(visible, filtered.length)} / {filtered.length} deals dikh rahi hain
              </p>
            </div>
          )}
        </>
      ) : (
        <div className="mt-5 rounded-3xl border border-dashed border-sage bg-paper px-6 py-14 text-center">
          <p className="font-display text-2xl font-bold text-ink">Koi deal nahi mili</p>
          <p className="mx-auto mt-2 max-w-md text-ink/70">
            Filter badal kar dekhein — ya naam ki spelling check karein. Hum wohi deals dikhate
            hain jo bank ki website par asal mein hain.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("sab");
              setCity("sab");
              setBank("sab");
            }}
            className="mt-5 rounded-full bg-pine px-6 py-3 font-bold text-cream transition hover:bg-emerald"
          >
            Saaray filters saaf karein
          </button>
        </div>
      )}
    </div>
  );
}
