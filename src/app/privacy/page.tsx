import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Reveal from "@/components/Reveal";
import { PageHero, SiteFooter, SiteHeader } from "@/components/SiteChrome";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy | BachatCard.pk",
  description:
    "BachatCard.pk ki privacy policy — hum kya maloomat lete hain, kya nahi lete (card number kabhi nahi), cookies aur ads ke baare mein saaf tafseel.",
  path: "/privacy",
});

const sections: [string, string[]][] = [
  [
    "Hum kya maloomat lete hain?",
    [
      "BachatCard.pk istemal karne ke liye account banana zaroori nahi. Hum aap se poora card number, CVV, PIN ya banking password kabhi nahi maangte — jo website ye maange, us se bachein.",
      "Agar aap contact ya ghalti-report form bharein to sirf wohi maloomat milti hai jo aap khud likhte hain (naam, email aur paigham), taake hum jawab de sakein.",
    ],
  ],
  [
    "Mere Cards aur sheher (browser mein save)",
    [
      "Jab aap 'Mere Cards' mein apne cards select karte hain ya apna sheher chunte hain, to ye selection sirf aap ke apne browser (localStorage) mein save hoti hai — hamare server par nahi bheji jati. Sirf card ka naam save hota hai, card number kabhi nahi.",
      "Browser ka data saaf karne se ye selection bhi mit jati hai. Location ki ijazat dein to hum sirf sab se qareeb sheher dhoondte hain; aap ki exact location kahin save ya bheji nahi jati.",
    ],
  ],
  [
    "Deal alerts",
    [
      "Browser notifications bina signup ke hain: aap ki pasand (categories, mere cards) aur dekhi hui deals ki list sirf aap ke apne browser (localStorage) mein rehti hai, hamare paas kuch nahi aata. Notification site khulne par milti hai; site band honay par bhejna server ke baad hoga.",
      "Agar aap email ya WhatsApp alerts ke liye number/email dein to wo, aap ki chuni hui banks/categories/shehron ke saath, hamare paas save hota hai taake jab wo system chalu ho to aap ko khabar mil sake. Abhi email/WhatsApp alerts bhejna live nahi hai — sirf subscription save hoti hai.",
      "Aap kabhi bhi alerts page se apni subscription band kar sakte hain. Email ya number kisi teesri party ko nahi diya jata aur na hi marketing ke liye becha jata hai.",
    ],
  ],
  [
    "Order request",
    [
      "Agar aap kisi restaurant se order request bhejein to aap ka naam, mobile number, address aur order ki tafseel hamare paas save hoti hai taake order restaurant tak pohanchaya ja sake aur aap se rabta ho sake. Payment cash on delivery hai — online card payment hum nahi lete, is liye card ki maloomat maangi hi nahi jati.",
    ],
  ],
  [
    "Ghalti report",
    [
      "Deal par ghalti report gum-naam hai — naam ya number nahi maanga jata. Sirf deal ki pehchan, wajah aur aap ki likhi tafseel save hoti hai taake hum deal dobara check kar sakein.",
    ],
  ],
  [
    "Feedback / review",
    [
      "Kabhi kabhi website istemal karne ke baad hum aap se raaye (feedback) maangte hain — star rating, chuni hui wajah aur jo kuch aap likhein. Naam aur phone bilkul optional hain, na dein to feedback gum-naam rehta hai. Ye maloomat sirf website behtar banane ke liye istemal hoti hai.",
      "Ye popup aik browser mein 30 din mein sirf aik dafa aata hai; 'Baad mein' dabane par dobara tang nahi karta.",
    ],
  ],
  [
    "Cookies aur ads",
    [
      "Website par Google AdSense ke ads lagaye ja sakte hain. Jab ads live hon ge to Google aur us ke partners cookies istemal kar ke aap ki dilchaspi ke mutabiq ads dikha sakte hain. Aap apne browser ki settings se cookies band kar sakte hain, lekin phir kuch sahulatain kaam nahi karein gi.",
      "Hum website ke istemal ko samajhne ke liye aam analytics bhi istemal kar sakte hain — masalan konsay pages zyada dekhe jate hain. Ye maloomat majmoi (aggregate) hoti hai, kisi aik shakhs ki pehchan is se nahi hoti.",
    ],
  ],
  [
    "Maloomat kisi ko bechte hain?",
    [
      "Nahi. Hum aap ki zaati maloomat kisi ko nahi bechte. Form ke zariye mili maloomat sirf aap ke sawal ka jawab dene ya ghalti theek karne ke liye istemal hoti hai.",
    ],
  ],
  [
    "Doosri websites ke links",
    [
      "BachatCard par banks aur merchants ki websites ke links ho sakte hain. Un websites ki privacy policy un ki apni hai — wahan ja kar un ki policy parh lena behtar hai.",
    ],
  ],
  [
    "Policy mein tabdeeli",
    [
      "Agar is policy mein koi bari tabdeeli ho to isi page par nayi tareekh ke saath likh di jayegi. Sawal ho to contact page se rabta karein.",
    ],
  ],
];

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <Reveal />
      <main className="flex-1">
        <PageHero
          kicker="Privacy Policy"
          title={
            <>
              Aap ki maloomat, <em className="italic text-gold">aap ki marzi</em>
            </>
          }
          intro="Seedhi baat: hum card number kabhi nahi maangte, maloomat bechte nahi, aur jo lete hain wo yahan saaf likha hai."
          crumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
        />
        <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
          <p data-reveal className="text-sm font-semibold text-ink/70">
            Aakhri update: 15 Dec 2026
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
