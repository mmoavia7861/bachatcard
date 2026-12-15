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

/* Phone app screens — hamari apni UI, Roman Urdu, sample data */
function ScreenDeals() {
  return (
    <div className="flex h-full flex-col bg-cream p-4">
      <p className="whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.14em] text-ink/45">Assalam-o-Alaikum</p>
      <p className="font-display text-[19px] font-black leading-tight text-ink">
        Aaj kahan <em className="italic text-emerald">bachat</em> hai?
      </p>
      <div className="mt-3 flex items-center gap-2 rounded-2xl border border-sage bg-paper px-3 py-2.5 text-[11px] font-medium text-ink/45">
        <Search size={13} className="text-emerald" aria-hidden="true" />
        &ldquo;Kababjees&rdquo; ya &ldquo;burger&rdquo; likhein
      </div>
      <p className="mt-4 text-[11px] font-black uppercase tracking-[0.14em] text-ink/50">
        Aap ke qareeb top deals
      </p>
      <div className="mt-2 space-y-2">
        {[
          ["Kababjees", "50% OFF", "Alfalah Premier", "bg-gold text-[#3a2a00]"],
          ["Bar.B.Q Tonight", "40% OFF", "HBL World Elite", "bg-emerald text-white"],
          ["Chaaye Khana", "35% OFF", "Meezan Visa Infinite", "bg-pine text-gold"],
        ].map(([name, off, bank, tone]) => (
          <div key={name} className="flex items-center gap-2.5 rounded-2xl border border-sage bg-paper p-2.5">
            <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-display text-[12px] font-black ${tone}`}>
              {off.split(" ")[0]}
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[13px] font-bold text-ink">{name}</span>
              <span className="block text-[10.5px] font-medium text-ink/50">{bank}</span>
            </span>
            <span className="ml-auto shrink-0 rounded-full bg-mint px-2 py-1 text-[10px] font-black text-emerald">
              {off}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-auto flex items-center justify-between rounded-2xl bg-pine px-3.5 py-3 text-cream">
        <span className="flex items-center gap-2 text-[11px] font-bold">
          <Wallet size={14} className="text-gold" aria-hidden="true" /> Mere cards: 3
        </span>
        <span className="text-[11px] font-black text-gold">164 deals</span>
      </div>
    </div>
  );
}

function ScreenMenu() {
  return (
    <div className="flex h-full flex-col bg-cream p-4">
      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink/45">Menu • Qeemat bachat ke saath</p>
      <p className="font-display text-[19px] font-black leading-tight text-ink">Kababjees</p>
      <p className="mt-1 inline-flex w-fit items-center gap-1 rounded-full bg-mint px-2 py-0.5 text-[10px] font-black text-emerald">
        <BadgeCheck size={11} aria-hidden="true" /> Alfalah Premier par 50% OFF
      </p>
      <div className="mt-4 space-y-2.5">
        {[
          ["Chicken Malai Boti", "Rs. 1,450", "Rs. 725"],
          ["Mutton Karahi (half)", "Rs. 2,890", "Rs. 1,445"],
          ["Reshmi Kabab", "Rs. 980", "Rs. 490"],
          ["Mint Margarita", "Rs. 420", "Rs. 210"],
        ].map(([item, was, now]) => (
          <div key={item} className="flex items-center justify-between rounded-2xl border border-sage bg-paper px-3 py-2.5">
            <span className="text-[12.5px] font-bold text-ink">{item}</span>
            <span className="text-right">
              <span className="block text-[10px] font-medium text-ink/40 line-through">{was}</span>
              <span className="block font-display text-[14px] font-black leading-none text-emerald">{now}</span>
            </span>
          </div>
        ))}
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
      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink/45">Bill check</p>
      <p className="font-display text-[19px] font-black leading-tight text-ink">
        Bill <span className="text-emerald">Rs. 3,890</span>
      </p>
      <p className="mt-1 text-[11.5px] font-medium text-ink/55">Konsa card sab se zyada bachaye ga?</p>
      <div className="mt-4 space-y-2">
        <div className="relative rounded-2xl border-2 border-gold bg-paper p-3 shadow-[0_10px_24px_-12px_rgba(184,134,11,0.55)]">
          <span className="absolute -top-2 right-3 rounded-full bg-gold px-2 py-0.5 text-[9px] font-black tracking-wide text-[#3a2a00]">
            BEST CARD
          </span>
          <p className="text-[13px] font-black text-ink">Bank Alfalah Premier</p>
          <p className="mt-0.5 flex items-baseline justify-between">
            <span className="text-[11px] font-semibold text-ink/50">50% OFF • cap Rs. 25,000</span>
            <span className="font-display text-[17px] font-black text-emerald">Rs. 1,945</span>
          </p>
        </div>
        {[
          ["HBL World Elite", "40% OFF", "Rs. 2,334"],
          ["Meezan Visa Infinite", "35% OFF", "Rs. 2,529"],
        ].map(([card, off, pay]) => (
          <div key={card} className="rounded-2xl border border-sage bg-paper p-3 opacity-80">
            <p className="text-[13px] font-bold text-ink">{card}</p>
            <p className="mt-0.5 flex items-baseline justify-between">
              <span className="text-[11px] font-semibold text-ink/50">{off}</span>
              <span className="font-display text-[15px] font-black text-ink/70">{pay}</span>
            </p>
          </div>
        ))}
      </div>
      <p className="mt-auto text-center text-[10.5px] font-semibold text-ink/45">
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
      <p className="mt-1 font-display text-[40px] font-black leading-none">Rs. 1,945</p>
      <p className="mt-2 max-w-[190px] text-[12px] leading-relaxed text-cream/70">
        Kababjees par Alfalah Premier se — bill Rs. 3,890 se Rs. 1,945.
      </p>
      <div className="mt-auto w-full rounded-2xl bg-white/10 px-3.5 py-3 text-[11.5px] font-bold">
        Is mahine ki kul bachat: <span className="text-gold">Rs. 6,320</span>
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
            Pakistan ke <strong className="text-ink">25 banks aur wallets</strong> ke card discounts,{" "}
            <strong className="text-ink">474 jaghon</strong> par,{" "}
            <strong className="text-ink">20 cities</strong> mein. Apne cards select karein — hum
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
              25 BANKS
            </span>
            <span
              data-sticker
              className="floaty absolute bottom-4 left-[3%] z-20 rotate-3 rounded-full bg-cream px-4 py-2 text-[12px] font-black tracking-wide text-pine shadow-lg sm:bottom-auto sm:left-[20%] sm:top-16"
              style={{ animationDelay: "1.1s" }}
            >
              474 JAGHEIN
            </span>
            <span
              data-sticker
              className="floaty absolute bottom-[16%] right-[5%] z-20 rotate-6 rounded-full bg-gold px-4 py-2 text-[12px] font-black tracking-wide text-[#3a2a00] shadow-lg sm:right-[13%]"
              style={{ animationDelay: "0.6s" }}
            >
              50% TAK OFF
            </span>

            <RotatingBadge />

            {/* fanned bank cards — left */}
            <div data-hero-cards aria-hidden="true" className="absolute bottom-[8%] left-[3%] z-10 hidden md:block lg:left-[8%]">
              <div className="relative h-44 w-72">
                <div className="absolute left-0 top-8 h-40 w-64 -rotate-[14deg] rounded-3xl bg-gradient-to-br from-[#1c2b22] to-[#0b1710] p-5 text-cream shadow-2xl">
                  <p className="font-display text-xl font-bold">HBL</p>
                  <p className="mt-1 text-[10px] font-bold tracking-[0.18em] text-gold">WORLD ELITE • 40% OFF</p>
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
                Kababjees — 50% OFF
              </p>
              <p className="mt-0.5 text-[11.5px] font-medium text-ink/55">Sirf 173 m door • Alfalah Premier</p>
            </div>
            <div
              data-notif="2"
              className="absolute right-3 top-[38%] z-20 w-[188px] rounded-2xl border border-sage bg-paper p-3.5 opacity-0 shadow-2xl sm:right-[7%] sm:w-[240px] lg:right-[13%]"
            >
              <p className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.14em] text-emerald">
                <CreditCard size={12} aria-hidden="true" /> Best card mil gaya
              </p>
              <p className="mt-1 font-display text-[17px] font-black leading-tight text-ink">
                Rs. 3,890 → Rs. 1,945
              </p>
              <p className="mt-0.5 text-[11.5px] font-medium text-ink/55">Alfalah Premier • −50% is bill par</p>
            </div>
            <div
              data-notif="3"
              className="absolute bottom-[18%] left-3 z-20 w-[188px] sm:bottom-[14%] rounded-2xl bg-gold p-3.5 opacity-0 shadow-2xl sm:left-[7%] sm:w-[240px] lg:left-[13%]"
            >
              <p className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.14em] text-[#8a6100]">
                <Sparkles size={12} aria-hidden="true" /> Bachat pakki
              </p>
              <p className="mt-1 font-display text-[17px] font-black leading-tight text-[#3a2a00]">
                Rs. 1,945 bachat ✓
              </p>
              <p className="mt-0.5 text-[11.5px] font-semibold text-[#3a2a00]/70">Is mahine kul Rs. 6,320</p>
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
