import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Mail, ShieldAlert } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import { PageHero, SiteFooter, SiteHeader } from "@/components/SiteChrome";

export const metadata: Metadata = pageMetadata({
  title: "Contact — Rabta Karein, Ghalti Report Karein | BachatCard.pk",
  description:
    "BachatCard.pk se rabta karein — sawal poochein ya kisi deal ki ghalti report karein. Hum bank ki official website se check kar ke theek karte hain.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <Reveal />
      <main className="flex-1">
        <PageHero
          kicker="Contact"
          title={
            <>
              Baat karein, <em className="italic text-gold">ghalti batayein</em>
            </>
          }
          intro="Sawal ho ya kisi deal mein ghalti nazar aaye — yahan likh dein. Ghalti wali deal hum bank ki official website se dobara check karte hain."
          crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        />
        <section className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_1.4fr] lg:px-8 lg:py-16">
          <div data-reveal>
            <h2 className="font-display text-3xl font-black tracking-tight text-ink">
              Seedha rabta
            </h2>
            <p className="mt-4 flex items-center gap-2.5 text-[17px] font-semibold text-ink/75">
              <Mail size={19} className="text-emerald" aria-hidden="true" />
              <a href="mailto:support@bachatcard.pk" className="transition hover:text-emerald">
                support@bachatcard.pk
              </a>
            </p>
            <div className="mt-8 rounded-3xl border border-sage bg-mint/60 p-6">
              <p className="flex items-center gap-2 font-display text-xl font-bold text-ink">
                <ShieldAlert size={20} className="text-clay" aria-hidden="true" />
                Hifazat ki baat
              </p>
              <p className="mt-2 leading-relaxed text-ink/65">
                Hum kabhi poora card number, CVV, PIN ya banking password nahi maangte — email par
                bhi nahi. Agar koi BachatCard ke naam par ye maange to wo dhoka hai, foran bank ko
                ittila dein.
              </p>
            </div>
            <p className="mt-6 leading-relaxed text-ink/60">
              Jawab aam tor par 2 kaam walay dinon mein mil jata hai. Ghalti report mein branch,
              din aur card ki tafseel likhne se check jaldi ho jata hai.
            </p>
          </div>
          <div data-reveal id="ghalti-report" className="scroll-mt-28">
            <ContactForm />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
