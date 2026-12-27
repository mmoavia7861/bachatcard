import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { BellRing, CalendarClock, Sparkles } from "lucide-react";
import AlertsForm from "@/components/AlertsForm";
import BrowserAlertsPanel from "@/components/BrowserAlertsPanel";
import UnsubscribeForm from "@/components/UnsubscribeForm";
import Reveal from "@/components/Reveal";
import { PageHero, SiteFooter, SiteHeader } from "@/components/SiteChrome";

export const metadata: Metadata = pageMetadata({
  title: "Deal Alerts — Nayi Deals Ki Khabar Sab Se Pehle | BachatCard.pk",
  description:
    "Bina signup browser notifications on karein — apne cards aur categories ki nayi deals ki khabar site khulte hi milegi. Free hai, spam nahi, kabhi bhi band kar sakte hain.",
  keywords: ["deal alerts Pakistan", "bank card offers alert", "discount alerts WhatsApp"],
  path: "/alerts",
});

export default function AlertsPage() {
  return (
    <>
      <SiteHeader />
      <Reveal />
      <main className="flex-1">
        <PageHero
          kicker="Deal Alerts"
          title={
            <>
              Nayi deal aaye, <em className="italic text-gold">khabar</em> sab se pehle aap ko
            </>
          }
          intro="Bina signup, sirf Allow dabayein — apne cards aur categories ki nayi deal aaye to browser notification milegi. Free hai, koi card number nahi."
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Deal Alerts" },
          ]}
        />

        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
            <div data-reveal>
              <h2 className="font-display text-3xl font-black tracking-tight text-ink">
                Alerts mein kya milega?
              </h2>
              <ul className="mt-6 space-y-5">
                <li className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-mint text-emerald">
                    <Sparkles size={20} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-bold text-ink">Nayi deals</p>
                    <p className="mt-1 leading-relaxed text-ink/70">
                      Aap ke bank ya sheher ki nayi offer list hotay hi khabar — cap aur din
                      ke saath, taake aap foran faida utha sakein.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-mint text-emerald">
                    <CalendarClock size={20} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-bold text-ink">Expiry ki yaad-dehani</p>
                    <p className="mt-1 leading-relaxed text-ink/70">
                      Jo deal khatam honay wali hai, us ki pehle se khabar — bachat haath se
                      na nikle.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-mint text-emerald">
                    <BellRing size={20} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-bold text-ink">Spam bilkul nahi</p>
                    <p className="mt-1 leading-relaxed text-ink/70">
                      Sirf wohi deals jo aap ne select ki hain. Number ya email kisi ko nahi
                      diya jata, aur kabhi bhi band kar sakte hain.
                    </p>
                  </div>
                </li>
              </ul>
              <p className="mt-8 rounded-2xl border border-dashed border-gold-deep/50 bg-gold/10 px-5 py-4 text-sm leading-relaxed text-ink/70">
                <strong className="text-ink">Sachi baat:</strong> browser notification abhi
                live hai — site khulte hi pichli visit ke baad aayi nayi deals ki khabar mil
                jati hai. Site band honay par bhejna aur email/WhatsApp alerts server ke baad
                honge (domain stage par). Hum jhoota waada nahi karte.
              </p>
            </div>

            <div
              data-reveal
              className="h-fit rounded-[32px] border border-sage bg-paper p-6 shadow-[0_24px_50px_-30px_rgba(6,63,39,0.45)] sm:p-8"
            >
              <BrowserAlertsPanel />
              <div className="my-8 border-t border-dashed border-sage" />
              <h2 className="font-display text-2xl font-black text-ink">
                Email / WhatsApp alerts
              </h2>
              <p className="mb-6 mt-1 text-sm text-ink/70">
                Ye wala tareeqa abhi tayyar ho raha hai — subscription save kar dein, system
                chalu hotay hi pehla message aayega.
              </p>
              <AlertsForm />
            </div>
          </div>

          <div
            id="band-karein"
            data-reveal
            className="mt-16 scroll-mt-28 rounded-[32px] border border-sage bg-paper p-6 sm:p-8"
          >
            <h2 className="font-display text-2xl font-black text-ink">
              Alerts band karna hai?
            </h2>
            <p className="mb-5 mt-1 max-w-2xl leading-relaxed text-ink/70">
              Jis email ya WhatsApp number par subscription hai, wohi likhein — alerts foran
              band ho jayein ge. Koi sawal nahi poocha jayega.
            </p>
            <UnsubscribeForm />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
