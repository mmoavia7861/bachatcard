import Link from "next/link";
import { faqLd } from "@/lib/seo";

export function JsonLd({ data }: { data: object }) {
  // JSON-LD injection se hifazat: <, > aur & ko unicode escape kar dein
  // taake koi string </script> band kar ke bahar na nikal sakay.
  const json = JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
  );
}

/** AEO direct-answer block — page ke oopar saaf, factual jawab asal numbers ke saath. */
export function AnswerBlock({ children }: { children: React.ReactNode }) {
  return (
    <section aria-label="Seedha jawab" className="mx-auto w-full max-w-7xl px-4 lg:px-8 pt-8 sm:px-6">
      <div className="rounded-2xl border border-pine/15 bg-paper px-5 py-4 text-[15px] leading-relaxed text-ink shadow-sm">
        {children}
      </div>
    </section>
  );
}

export function FaqSection({
  faqs,
  heading = "Aksar poochay janay walay sawal",
}: {
  faqs: { q: string; a: string }[];
  heading?: string;
}) {
  if (!faqs.length) return null;
  return (
    <section className="mx-auto w-full max-w-7xl px-4 lg:px-8 py-10 sm:px-6">
      <JsonLd data={faqLd(faqs)} />
      <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">{heading}</h2>
      <div className="mt-5 divide-y divide-pine/10 rounded-2xl border border-pine/15 bg-paper">
        {faqs.map((f) => (
          <details key={f.q} className="group px-5 py-4">
            <summary className="cursor-pointer list-none font-medium text-ink marker:hidden">
              {f.q}
            </summary>
            <p className="mt-2 text-[15px] leading-relaxed text-ink/80">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function RelatedLinks({
  heading,
  links,
}: {
  heading: string;
  links: { label: string; href: string }[];
}) {
  if (!links.length) return null;
  return (
    <section className="mx-auto w-full max-w-7xl px-4 lg:px-8 pb-12 sm:px-6">
      <h2 className="font-display text-2xl font-semibold text-ink">{heading}</h2>
      <ul className="mt-4 flex flex-wrap gap-2">
        {links.map((l) => (
          <li key={l.href + l.label}>
            <Link
              href={l.href}
              className="inline-block rounded-full border border-pine/20 bg-paper px-4 py-2 text-sm font-medium text-pine transition hover:border-emerald hover:bg-mint"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
