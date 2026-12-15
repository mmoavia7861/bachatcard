import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Reveal from "@/components/Reveal";
import { PageHero, SiteFooter, SiteHeader } from "@/components/SiteChrome";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Use | BachatCard.pk",
  description:
    "BachatCard.pk istemal karne ki shartein — deals ki maloomat banks ki websites se li jati hai, discount bank aur merchant ki offer par munhasir hai.",
  path: "/terms",
});

const sections: [string, string[]][] = [
  [
    "BachatCard kya hai?",
    [
      "BachatCard.pk aik maloomati website hai jo Pakistan ke banks ki card deals aik jagah dikhati hai. Hum bank nahi hain, kisi bank se affiliated nahi hain, aur discount hum nahi dete — discount bank aur merchant ki offer se milta hai.",
    ],
  ],
  [
    "Deals ki maloomat",
    [
      "Har deal bank ki official website se li jati hai aur us par cap aur last-checked date likhi hoti hai, expiry jahan bank ne di ho. Banks offers kisi bhi waqt badal ya khatam kar sakte hain, is liye counter par discount confirm kar lena aap ki zimmedari hai.",
      "Hum maloomat durust rakhne ki poori koshish karte hain, lekin kisi deal ke na milne par honay walay nuqsan ki zimmedari BachatCard par nahi hogi. Ghalti nazar aaye to report karein, hum check kar ke theek karein ge.",
    ],
  ],
  [
    "Website ka istemal",
    [
      "Website zaati istemal ke liye free hai. Data ko baray paimanay par copy kar ke apni website par lagana mana hai. Website ko nuqsan pohnchane ya ghalat istemal karne ki koshish par rasai roki ja sakti hai.",
    ],
  ],
  [
    "Ads",
    [
      "Website par Google AdSense ke ads chalte hain. Ads mein dikhne wali cheezon ki zimmedari un ke ishtehaar dene walon par hai.",
    ],
  ],
  [
    "Shartein mein tabdeeli",
    [
      "Ye shartein waqt ke saath badal sakti hain. Nayi shartein isi page par lag jayein gi aur website istemal karna un se ittefaq samjha jayega.",
    ],
  ],
];

export default function TermsPage() {
  return (
    <>
      <SiteHeader />
      <Reveal />
      <main className="flex-1">
        <PageHero
          kicker="Terms of Use"
          title={
            <>
              Istemal ki <em className="italic text-gold">shartein</em>
            </>
          }
          intro="Chand seedhi baatein: hum maloomat dete hain, discount bank aur merchant dete hain — aur har deal par expiry saaf likhi hoti hai."
          crumbs={[{ label: "Home", href: "/" }, { label: "Terms" }]}
        />
        <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
          <p data-reveal className="text-sm font-semibold text-ink/70">
            Aakhri update: 14 Dec 2026
          </p>
          {sections.map(([heading, paras]) => (
            <section key={heading} data-reveal className="mt-10">
              <h2 className="font-display text-3xl font-black tracking-tight text-ink">{heading}</h2>
              {paras.map((p) => (
                <p key={p} className="mt-4 text-[17px] leading-[1.85] text-ink/75">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
