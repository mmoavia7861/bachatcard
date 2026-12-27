import {
  ArrowRight,
  BadgeCheck,
  Bell,
  Check,
  CreditCard,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react";
import {
  allOffers,
  cardDisplayName,
  formatRs,
  merchantCitiesLabel,
  offersByBank,
  offersByMerchant,
  SITE_STATS,
  type OfferView,
} from "@/lib/data";
import { fallbackMenu, menus } from "@/lib/menus";

/* Phone app screens — hamari apni UI, Roman Urdu.
   Deals ASAL verified data (src/lib/data.ts) se compute hoti hain —
   weekly data update par hero khud badal jata hai, koi hardcoded
   discount/bank/card nahi. Menu qeematein sample hain (menus.ts note). */
/* Daily best restaurant — Moavia ka order (27 Dec 2026): banner par
   hamesha woh restaurant ho jis par sab se zyada off hai, aur ye
   daily update (rebuild) par khud badal jaye, batana na pare.
   Rank: discount % pehle, phir cap zyada, phir named card ko
   "Select Cards" par tarjeeh. Expired deal kabhi anchor nahi banti
   (expiry aaj se pehle wali exclude; expiry null = bank ne date
   nahi di, deal listed hai). Build static hai, is liye "aaj" =
   build ka din — daily update ki rebuild par anchor fresh hota hai. */
const todayIso = new Date().toISOString().slice(0, 10);
const notExpired = (o: OfferView) => !o.expiry || o.expiry >= todayIso;
const byRank = (a: OfferView, b: OfferView) =>
  b.discount - a.discount ||
  (b.cap ?? 0) - (a.cap ?? 0) ||
  Number(a.card.name === "Select Cards") - Number(b.card.name === "Select Cards");
const rankedKhana = allOffers()
  .filter((o) => o.category.slug === "khana" && notExpired(o))
  .sort(byRank);
const anchor = rankedKhana[0];
const topDeals: OfferView[] = [];
for (const o of rankedKhana) {
  if (!topDeals.some((t) => t.merchantSlug === o.merchantSlug)) topDeals.push(o);
  if (topDeals.length === 3) break;
}
const anchorOffers = [
  anchor,
  ...offersByMerchant(anchor.merchantSlug).filter(
    (o) => o.id !== anchor.id && notExpired(o),
  ),
].slice(0, 3);
const BILL = 3890;
const payFor = (o: OfferView) =>
  BILL - Math.min(Math.round((BILL * o.discount) / 100), o.cap ?? Number.POSITIVE_INFINITY);
const anchorPay = payFor(anchor);
const anchorSaved = BILL - anchorPay;
const maxDiscount = Math.max(...allOffers().filter(notExpired).map((o) => o.discount));
const hblBest = offersByBank("hbl")[0];
const TONES = ["bg-gold text-[#3a2a00]", "bg-emerald text-white", "bg-pine text-gold"];
const shortCard = (o: OfferView) =>
  cardDisplayName(o.card, o.bank)
    .replace("Bank Alfalah Premier Visa Infinite Debit Card", "Alfalah Premier")
    .replace("Mastercard World Credit Card", "Mastercard World")
    .replace(" Visa Infinite Debit Card", " Visa Infinite")
    .replace(" Visa Signature Debit Card", " Visa Signature")
    .replace("Faysal Islami Priority World Debit Card", "Faysal Priority World")
    .replace("Easypaisa Easy Paisa DebitCard", "Easypaisa Debit Card")
    .replace("JazzCash JazzCash Women Debit Card", "JazzCash Women Debit");
/* Homepage (page.tsx) ka Bill card aur marquee bhi isi daily-best
   deal se bante hain — aik hi anchor, har jagah aik hi restaurant. */
export const heroAnchor = anchor;
export const heroBill = BILL;
export const heroPay = anchorPay;
export const heroCardLabel = shortCard(anchor);
function ScreenDeals() {
  return (
    <div className="flex h-full flex-col bg-cream p-4">
      <p className="whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.14em] text-ink/70">Assalam-o-Alaikum</p>
      <p className="font-display text-[19px] font-black leading-tight text-ink">
        Aaj kahan <em className="italic text-emerald">bachat</em> hai?
      </p>
      <div className="mt-3 flex items-center gap-2 rounded-2xl border border-sage bg-paper px-3 py-2.5 text-[11px] font-medium text-ink/70">
        <Search size={13} className="text-emerald" aria-hidden="true" />
        &ldquo;{anchor.merchant.name}&rdquo; ya &ldquo;burger&rdquo; likhein
      </div>
      <p className="mt-4 text-[11px] font-black uppercase tracking-[0.14em] text-ink/70">
        Aap ke qareeb top deals
      </p>
      <div className="mt-2 space-y-2">
        {topDeals.map((o, i) => { const name = o.merchant.name, off = `${o.discount}% OFF`, bank = shortCard(o), tone = TONES[i % TONES.length]; return (
          <div key={name} className="flex items-center gap-2.5 rounded-2xl border border-sage bg-paper p-2.5">
            <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-display text-[12px] font-black ${tone}`}>
              {off.split(" ")[0]}
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[13px] font-bold text-ink">{name}</span>
              <span className="block text-[10.5px] font-medium text-ink/70">{bank}</span>
            </span>
            <span className="ml-auto shrink-0 rounded-full bg-mint px-2 py-1 text-[10px] font-black text-emerald">
              {off}
            </span>
          </div>
        ); })}
      </div>
      <div className="mt-auto flex items-center justify-between rounded-2xl bg-pine px-3.5 py-3 text-cream">
        <span className="flex items-center gap-2 text-[11px] font-bold">
          <Wallet size={14} className="text-gold" aria-hidden="true" /> Mere cards
        </span>
        <span className="text-[11px] font-black text-gold">{SITE_STATS.offers.toLocaleString("en-US")} deals</span>
      </div>
    </div>
  );
}

function ScreenMenu() {
  return (
    <div className="flex h-full flex-col bg-cream p-4">
      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink/70">Sample menu • Qeemat bachat ke saath</p>
      <p className="font-display text-[19px] font-black leading-tight text-ink">{anchor.merchant.name}</p>
      <p className="mt-1 inline-flex w-fit items-center gap-1 rounded-full bg-mint px-2 py-0.5 text-[10px] font-black text-emerald">
        <BadgeCheck size={11} aria-hidden="true" /> {shortCard(anchor)} par {anchor.discount}% OFF
      </p>
      <div className="mt-4 space-y-2.5">
        {(menus[anchor.merchantSlug] ?? fallbackMenu).slice(0, 4).map((m) => { const item = m.name, was = formatRs(m.price), now = formatRs(Math.round(m.price * (1 - anchor.discount / 100))); return (
          <div key={item} className="flex items-center justify-between rounded-2xl border border-sage bg-paper px-3 py-2.5">
            <span className="text-[12.5px] font-bold text-ink">{item}</span>
            <span className="text-right">
              <span className="block text-[10px] font-medium text-ink/70 line-through">{was}</span>
              <span className="block font-display text-[14px] font-black leading-none text-emerald">{now}</span>
            </span>
          </div>
        ); })}
      </div>
      <div className="mt-auto rounded-2xl bg-gold px-3.5 py-3 text-center text-[12.5px] font-black text-[#3a2a00]">
        Order karein — bachat qeemat mein shamil
      </div>
    </div>
  );
}

function ScreenBill() {
  return (
    <div className="flex h-full flex-col bg-cream p-4">
      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink/70">Bill check</p>
      <p className="font-display text-[19px] font-black leading-tight text-ink">
        Bill <span className="text-emerald">{formatRs(BILL)}</span>
      </p>
      <p className="mt-1 text-[11.5px] font-medium text-ink/70">Konsa card sab se zyada bachaye ga?</p>
      <div className="mt-4 space-y-2">
        <div className="relative rounded-2xl border-2 border-gold bg-paper p-3 shadow-[0_10px_24px_-12px_rgba(184,134,11,0.55)]">
          <span className="absolute -top-2 right-3 rounded-full bg-gold px-2 py-0.5 text-[9px] font-black tracking-wide text-[#3a2a00]">
            BEST CARD
          </span>
          <p className="text-[13px] font-black text-ink">{shortCard(anchor)}</p>
          <p className="mt-0.5 flex items-baseline justify-between">
            <span className="text-[11px] font-semibold text-ink/70">{anchor.discount}% OFF{anchor.cap ? ` • cap ${formatRs(anchor.cap)}` : ""}</span>
            <span className="font-display text-[17px] font-black text-emerald">{formatRs(anchorPay)}</span>
          </p>
        </div>
        {anchorOffers.slice(1).map((o) => { const card = shortCard(o), off = `${o.discount}% OFF`, pay = formatRs(payFor(o)); return (
          <div key={card} className="rounded-2xl border border-sage bg-paper p-3 opacity-80">
            <p className="text-[13px] font-bold text-ink">{card}</p>
            <p className="mt-0.5 flex items-baseline justify-between">
              <span className="text-[11px] font-semibold text-ink/70">{off}</span>
              <span className="font-display text-[15px] font-black text-ink/70">{pay}</span>
            </p>
          </div>
        ); })}
      </div>
      <p className="mt-auto text-center text-[10.5px] font-semibold text-ink/70">
        Cap aur din ki shart deal par saaf likhi hai
      </p>
    </div>
  );
}

function ScreenSaved() {
  return (
    <div className="relative flex h-full flex-col items-center bg-pine p-4 text-center text-cream">
      {[
        "left-6 top-16 bg-gold",
        "right-8 top-24 bg-cream",
        "left-10 top-40 bg-leaf",
        "right-6 top-48 bg-gold",
        "left-16 top-64 bg-cream/70",
        "right-14 top-72 bg-leaf",
      ].map((pos, i) => (
        <span key={i} aria-hidden="true" className={`absolute h-2 w-2 rotate-45 ${pos}`} />
      ))}
      <span className="mt-10 flex h-16 w-16 items-center justify-center rounded-full bg-gold text-pine shadow-[0_16px_36px_-10px_rgba(245,179,1,0.7)]">
        <Check size={32} strokeWidth={3.2} aria-hidden="true" />
      </span>
      <p className="mt-5 text-[11px] font-black uppercase tracking-[0.2em] text-gold">Bachat ho gayi</p>
      <p className="mt-1 font-display text-[40px] font-black leading-none">{formatRs(anchorSaved)}</p>
      <p className="mt-2 max-w-[190px] text-[12px] leading-relaxed text-cream/70">
        {anchor.merchant.name} par {shortCard(anchor)} se — bill {formatRs(BILL)} se {formatRs(anchorPay)}.
      </p>
      <div className="mt-auto w-full rounded-2xl bg-white/10 px-3.5 py-3 text-[11.5px] font-bold">
        Kul verified deals: <span className="text-gold">{SITE_STATS.offers.toLocaleString("en-US")}</span>
      </div>
    </div>
  );
}

function RotatingBadge() {
  return (
    <div
      data-hero-badge
      aria-hidden="true"
      className="absolute right-[6%] top-6 z-20 hidden h-28 w-28 sm:block lg:right-[12%]"
    >
      <svg viewBox="0 0 120 120" className="spin-slow h-full w-full">
        <defs>
          <path id="badge-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
        </defs>
        <circle cx="60" cy="60" r="58" fill="#063f27" stroke="#f5b301" strokeWidth="1.5" />
        <text fill="#fffbf2" fontSize="10.5" fontWeight="800" letterSpacing="2.1">
          <textPath href="#badge-circle">FREE FOREVER • NO CARD NUMBER •</textPath>
        </text>
      </svg>
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold font-display text-lg font-black text-pine">
          %
        </span>
      </span>
    </div>
  );
}

export default function HeroShowcase() {
  return (
    <section data-hero-pin className="grain relative overflow-hidden">
      <div className="flex h-[calc(100svh-72px)] min-h-[620px] flex-col">
        {/* hero text — scroll par fade/lift ho jata hai */}
        <div data-hero-text className="relative z-20 px-4 pb-5 pt-8 text-center sm:pt-10">
          <p
            data-hero
            className="inline-flex items-center gap-2 rounded-full border border-gold/70 bg-[#fff3d6] px-3.5 py-1.5 text-[10px] font-black tracking-[0.14em] text-[#8a6100] sm:text-[11px]"
          >
            <ShieldCheck size={14} aria-hidden="true" />
            100% FREE • KOI CARD NUMBER NAHI • KOI SIGN-UP NAHI
          </p>
          <h1
            data-hero
            className="mx-auto mt-5 max-w-4xl font-display text-[46px] font-black leading-[0.98] tracking-tight text-ink sm:text-7xl lg:text-[88px]"
          >
            Har card par{" "}
            <em className="relative whitespace-nowrap font-black italic text-emerald">
              bachat
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 220 14" fill="none" aria-hidden="true">
                <path d="M4 10 C 60 2, 160 2, 216 8" stroke="#f5b301" strokeWidth="6" strokeLinecap="round" />
              </svg>
            </em>
            ,<br />
            aik hi jagah.
          </h1>
          <p data-hero className="mx-auto mt-5 max-w-2xl text-[16px] leading-relaxed text-ink/65 sm:text-lg">
            Pakistan ke <strong className="text-ink">{SITE_STATS.banks} banks aur wallets</strong> ke card discounts,{" "}
            <strong className="text-ink">{SITE_STATS.places} jaghon</strong> par,{" "}
            <strong className="text-ink">{SITE_STATS.cities} cities</strong> mein. Apne cards select karein — hum
            batayein ge kahan kitni bachat hogi, aur konsa card sab se best hai.
          </p>
          <div data-hero className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#calculator"
              className="inline-flex items-center gap-2 rounded-full bg-pine px-7 py-3.5 font-bold text-cream shadow-xl shadow-pine/25 transition hover:bg-emerald"
            >
              Meri bachat ginain <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a
              href="#deals"
              className="inline-flex items-center gap-2 rounded-full border-2 border-pine bg-cream px-7 py-3.5 font-bold text-pine transition hover:bg-mint"
            >
              Deals dekhein
            </a>
          </div>
        </div>

        {/* colour panel — scroll par full screen ho jata hai */}
        <div data-panel-wrap className="relative z-10 min-h-0 flex-1 px-3 sm:px-6">
          <div
            data-hero-panel
            className="panel-grid relative h-full overflow-hidden rounded-t-[36px] bg-pine shadow-[0_-24px_60px_-30px_rgba(6,63,39,0.55)]"
          >
            {/* giant outline words behind phone */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span
                data-outline="left"
                className="outline-word-light whitespace-nowrap font-display text-[17vw] font-black leading-[0.9] tracking-tight lg:text-[190px]"
              >
                HAR CARD
              </span>
              <span
                data-outline="right"
                className="outline-word-light whitespace-nowrap font-display text-[17vw] font-black leading-[0.9] tracking-tight lg:text-[190px]"
              >
                BACHAT
              </span>
            </div>

            {/* sticker badges */}
            <span
              data-sticker
              className="floaty absolute left-[5%] top-5 z-20 -rotate-6 rounded-full bg-gold px-4 py-2 text-[12px] font-black tracking-wide text-[#3a2a00] shadow-lg sm:left-[14%]"
            >
              {SITE_STATS.banks} BANKS
            </span>
            <span
              data-sticker
              className="floaty absolute bottom-4 left-[3%] z-20 rotate-3 rounded-full bg-cream px-4 py-2 text-[12px] font-black tracking-wide text-pine shadow-lg sm:bottom-auto sm:left-[20%] sm:top-16"
              style={{ animationDelay: "1.1s" }}
            >
              {SITE_STATS.places} JAGHEIN
            </span>
            <span
              data-sticker
              className="floaty absolute bottom-[16%] right-[5%] z-20 rotate-6 rounded-full bg-gold px-4 py-2 text-[12px] font-black tracking-wide text-[#3a2a00] shadow-lg sm:right-[13%]"
              style={{ animationDelay: "0.6s" }}
            >
              {maxDiscount}% TAK OFF
            </span>

            <RotatingBadge />

            {/* fanned bank cards — left */}
            <div data-hero-cards aria-hidden="true" className="absolute bottom-[8%] left-[3%] z-10 hidden md:block lg:left-[8%]">
              <div className="relative h-44 w-72">
                <div className="absolute left-0 top-8 h-40 w-64 -rotate-[14deg] rounded-3xl bg-gradient-to-br from-[#1c2b22] to-[#0b1710] p-5 text-cream shadow-2xl">
                  <p className="font-display text-xl font-bold">HBL</p>
                  <p className="mt-1 text-[10px] font-bold tracking-[0.18em] text-gold">{hblBest ? `${hblBest.discount}% TAK OFF` : "CARD DEALS"}</p>
                  <p className="mt-12 font-mono text-xs tracking-widest text-cream/70">•••• •••• •••• 2026</p>
                </div>
                <div className="absolute left-10 top-0 h-40 w-64 rotate-[7deg] rounded-3xl bg-gradient-to-br from-leaf to-emerald p-5 text-cream shadow-2xl">
                  <p className="font-display text-xl font-black">
                    Bachat<span className="text-gold">Card</span>
                  </p>
                  <p className="mt-1 text-[10px] font-bold tracking-[0.18em] text-gold">HAR CARD PAR BACHAT</p>
                  <p className="mt-12 font-mono text-xs tracking-widest">•••• •••• •••• 2026</p>
                </div>
              </div>
            </div>

            {/* gold coins — right */}
            <div data-hero-coins aria-hidden="true" className="absolute bottom-[10%] right-[3%] z-10 hidden md:block lg:right-[8%]">
              <div className="relative h-44 w-44">
                <span className="coin absolute bottom-0 left-2 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-[#ffd34d] to-gold font-display text-3xl font-black text-[#8a6100] shadow-[inset_0_0_0_5px_rgba(138,97,0,0.35),0_18px_30px_-12px_rgba(0,0,0,0.5)]">
                  %
                </span>
                <span
                  className="coin absolute bottom-16 right-0 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#ffd34d] to-gold font-display text-xl font-black text-[#8a6100] shadow-[inset_0_0_0_4px_rgba(138,97,0,0.35),0_14px_24px_-10px_rgba(0,0,0,0.5)]"
                  style={{ animationDelay: "0.9s" }}
                >
                  Rs
                </span>
                <span
                  className="coin absolute left-16 top-0 flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#ffd34d] to-gold font-display text-sm font-black text-[#8a6100] shadow-[inset_0_0_0_3px_rgba(138,97,0,0.35)]"
                  style={{ animationDelay: "1.7s" }}
                >
                  %
                </span>
              </div>
            </div>

            {/* phone mockup */}
            <div className="absolute inset-x-0 bottom-0 top-0 z-10 flex items-start justify-center pt-5 sm:pt-8">
              <div
                data-phone
                className="relative aspect-[9/19] w-[268px] max-w-[84vw] sm:w-[318px] lg:w-[338px] overflow-hidden rounded-t-[44px] border-[10px] border-b-0 border-[#101a13] bg-cream shadow-[0_40px_80px_-24px_rgba(0,0,0,0.65)]"
                role="img"
                aria-label="BachatCard app — deals, menu prices, best card aur bachat ki screens"
              >
                <span aria-hidden="true" className="absolute left-1/2 top-2 z-30 h-5 w-24 -translate-x-1/2 rounded-full bg-[#101a13]" />
                <div data-screen="1" className="absolute inset-0 pt-6">
                  <ScreenDeals />
                </div>
                <div data-screen="2" className="absolute inset-0 pt-6 opacity-0">
                  <ScreenMenu />
                </div>
                <div data-screen="3" className="absolute inset-0 pt-6 opacity-0">
                  <ScreenBill />
                </div>
                <div data-screen="4" className="absolute inset-0 pt-6 opacity-0">
                  <ScreenSaved />
                </div>
              </div>
            </div>

            {/* notification cards */}
            <div
              data-notif="1"
              className="absolute left-3 top-[30%] z-20 w-[188px] rounded-2xl border border-sage bg-paper p-3.5 opacity-0 shadow-2xl sm:left-[7%] sm:w-[240px] lg:left-[13%]"
            >
              <p className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.14em] text-emerald">
                <MapPin size={12} aria-hidden="true" /> Deal qareeb hai
              </p>
              <p className="mt-1 font-display text-[17px] font-black leading-tight text-ink">
                {anchor.merchant.name} — {anchor.discount}% OFF
              </p>
              <p className="mt-0.5 text-[11.5px] font-medium text-ink/70">{merchantCitiesLabel(anchor.merchant)} • {shortCard(anchor)}</p>
            </div>
            <div
              data-notif="2"
              className="absolute right-3 top-[38%] z-20 w-[188px] rounded-2xl border border-sage bg-paper p-3.5 opacity-0 shadow-2xl sm:right-[7%] sm:w-[240px] lg:right-[13%]"
            >
              <p className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.14em] text-emerald">
                <CreditCard size={12} aria-hidden="true" /> Best card mil gaya
              </p>
              <p className="mt-1 font-display text-[17px] font-black leading-tight text-ink">
                {formatRs(BILL)} → {formatRs(anchorPay)}
              </p>
              <p className="mt-0.5 text-[11.5px] font-medium text-ink/70">{shortCard(anchor)} • −{anchor.discount}% is bill par</p>
            </div>
            <div
              data-notif="3"
              className="absolute bottom-[18%] left-3 z-20 w-[188px] sm:bottom-[14%] rounded-2xl bg-gold p-3.5 opacity-0 shadow-2xl sm:left-[7%] sm:w-[240px] lg:left-[13%]"
            >
              <p className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.14em] text-[#8a6100]">
                <Sparkles size={12} aria-hidden="true" /> Bachat pakki
              </p>
              <p className="mt-1 font-display text-[17px] font-black leading-tight text-[#3a2a00]">
                {formatRs(anchorSaved)} bachat ✓
              </p>
              <p className="mt-0.5 text-[11.5px] font-semibold text-[#3a2a00]/70">{SITE_STATS.offers.toLocaleString("en-US")} verified deals</p>
            </div>

            <p
              data-scroll-caption
              className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-black/30 px-4 py-2 text-[10px] font-black uppercase tracking-[0.24em] text-cream/85 opacity-0 backdrop-blur-sm sm:text-[11px]"
            >
              <Bell size={13} className="text-gold" aria-hidden="true" />
              Scroll — app kaam karta huwa
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
