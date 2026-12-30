import Link from "next/link";
import { Search } from "lucide-react";
import MyCardsButton from "@/components/MyCardsButton";

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2 sm:gap-2.5">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-leaf to-pine font-display text-[20px] font-black text-gold shadow-md shadow-emerald/25 sm:h-10 sm:w-10 sm:text-[22px]">
        B
      </span>
      <span
        className={`font-display text-[15px] font-black tracking-tight min-[400px]:text-[17px] sm:text-[22px] ${
          dark ? "text-cream" : "text-ink"
        }`}
      >
        Bachat<span className={dark ? "text-[#8fe3b0]" : "text-emerald"}>Card</span>
        <span className={dark ? "text-gold" : "text-gold-deep"}>.pk</span>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-sage/80 bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-2 px-3 min-[400px]:px-4 sm:gap-4 sm:px-6 lg:px-8">
        <Logo />
        <nav
          className="hidden items-center gap-8 text-[15px] font-semibold text-ink/75 md:flex"
          aria-label="Main"
        >
          <Link href="/deals" className="transition hover:text-emerald">Deals</Link>
          <Link href="/banks" className="transition hover:text-emerald">Banks</Link>
          <Link href="/cities" className="transition hover:text-emerald">Cities</Link>
          <Link href="/konsa-card" className="transition hover:text-emerald">Konsa Card Loon?</Link>
          <Link href="/bill-calculator" className="transition hover:text-emerald">Bill Calculator</Link>
          <Link href="/alerts" className="transition hover:text-emerald">Deal Alerts</Link>
          <Link href="/guides" className="transition hover:text-emerald">Guides</Link>
        </nav>
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <Link
            href="/deals"
            aria-label="Deals dhoondein"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-sage bg-paper text-emerald transition hover:border-emerald"
          >
            <Search size={18} aria-hidden="true" />
          </Link>
          <MyCardsButton />
        </div>
      </div>
      {/* mobile nav */}
      <nav
        className="flex items-center gap-6 overflow-x-auto border-t border-sage/60 px-4 py-2.5 text-sm font-semibold text-ink/75 md:hidden"
        aria-label="Mobile"
      >
        <Link href="/deals" className="whitespace-nowrap">Deals</Link>
        <Link href="/mere-cards" className="whitespace-nowrap">Mere Cards</Link>
        <Link href="/konsa-card" className="whitespace-nowrap">Konsa Card Loon?</Link>
        <Link href="/bill-calculator" className="whitespace-nowrap">Bill Calculator</Link>
        <Link href="/banks" className="whitespace-nowrap">Banks</Link>
        <Link href="/cities" className="whitespace-nowrap">Cities</Link>
        <Link href="/alerts" className="whitespace-nowrap">Deal Alerts</Link>
        <Link href="/guides" className="whitespace-nowrap">Guides</Link>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-[#0e2417] text-cream/70">
      <div className="diamond-strip" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-8">
        <div>
          <Logo dark />
          <p className="mt-5 max-w-sm leading-relaxed">
            Har card par bachat, aik hi jagah. 25 banks aur wallets, 1436 jaghein, 26 cities — har deal
            cap aur last-checked date ke saath, bank ki official website se check ki hui.
          </p>
          <p className="mt-4 text-sm text-cream/65">
            BachatCard kisi bank se affiliated nahi hai. Discounts banks aur merchants ki offers
            par munhasir hain.
          </p>
        </div>
        <nav aria-label="Deals">
          <h3 className="font-display text-lg font-bold text-cream">Deals</h3>
          <ul className="mt-4 space-y-2.5">
            <li><Link href="/deals" className="transition hover:text-gold">Saari deals</Link></li>
            <li><Link href="/mere-cards" className="transition hover:text-gold">Mere Cards — meri deals</Link></li>
            <li><Link href="/konsa-card" className="transition hover:text-gold">Konsa card loon?</Link></li>
            <li><Link href="/bill-calculator" className="transition hover:text-gold">Bill Calculator — bachat ginain</Link></li>
            <li><Link href="/alerts" className="transition hover:text-gold">Deal alerts</Link></li>
            <li><Link href="/banks" className="transition hover:text-gold">Bank ke hisaab se</Link></li>
            <li><Link href="/cards" className="transition hover:text-gold">Card ke hisaab se</Link></li>
            <li><Link href="/cities" className="transition hover:text-gold">City ke hisaab se</Link></li>
            <li><Link href="/categories/khana" className="transition hover:text-gold">Khana deals</Link></li>
            <li><Link href="/#calculator" className="transition hover:text-gold">Bachat Ginain</Link></li>
          </ul>
        </nav>
        <nav aria-label="Guides">
          <h3 className="font-display text-lg font-bold text-cream">Guides</h3>
          <ul className="mt-4 space-y-2.5">
            <li><Link href="/guides/best-discount-apps-pakistan" className="transition hover:text-gold">Best discount apps in Pakistan</Link></li>
            <li><Link href="/guides/konsa-card-sab-se-zyada-bachat" className="transition hover:text-gold">Konsa card sab se zyada bachat deta hai?</Link></li>
            <li><Link href="/guides/restaurant-card-discount-guide" className="transition hover:text-gold">Restaurant par card discount kaise lein</Link></li>
            <li><Link href="/guides" className="transition hover:text-gold">Saari guides</Link></li>
          </ul>
        </nav>
        <nav aria-label="Company">
          <h3 className="font-display text-lg font-bold text-cream">Company</h3>
          <ul className="mt-4 space-y-2.5">
            <li><Link href="/about" className="transition hover:text-gold">Hamare baare mein</Link></li>
            <li><Link href="/privacy" className="transition hover:text-gold">Privacy Policy</Link></li>
            <li><Link href="/terms" className="transition hover:text-gold">Terms</Link></li>
            <li><Link href="/contact" className="transition hover:text-gold">Contact</Link></li>
            <li><Link href="/contact#ghalti-report" className="transition hover:text-gold">Ghalti Report Karein</Link></li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-5 text-sm text-cream/65 sm:px-6 lg:px-8">
          <p>© 2026 BachatCard.pk — Pakistan mein banaya gaya. Website: <a href="https://moaviaseo.com/" className="transition hover:text-gold">Moavia Hassan</a></p>
          <p>Har deal check ki hui • Koi card number nahi • 100% free</p>
        </div>
      </div>
    </footer>
  );
}

/** Subpage hero band — deep emerald, grid pattern, breadcrumb. */
export function PageHero({
  kicker,
  title,
  intro,
  crumbs,
}: {
  kicker: string;
  title: React.ReactNode;
  intro?: string;
  crumbs: { label: string; href?: string }[];
}) {
  return (
    <section className="panel-grid relative overflow-hidden bg-pine text-cream">
      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <nav aria-label="Breadcrumb" className="text-[13px] font-semibold text-cream/55">
          <ol className="flex flex-wrap items-center gap-1.5">
            {crumbs.map((c, i) => (
              <li key={i} className="flex items-center gap-1.5">
                {i > 0 && <span aria-hidden="true" className="text-gold">›</span>}
                {c.href ? (
                  <Link href={c.href} className="transition hover:text-gold">{c.label}</Link>
                ) : (
                  <span className="text-cream/85">{c.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <p className="mt-6 flex items-center gap-3 text-[12px] font-black uppercase tracking-[0.22em] text-gold">
          <span className="h-px w-10 bg-gold" aria-hidden="true" />
          {kicker}
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl">
          {title}
        </h1>
        {intro && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-cream/70">{intro}</p>}
      </div>
      <div className="diamond-strip" aria-hidden="true" />
    </section>
  );
}
