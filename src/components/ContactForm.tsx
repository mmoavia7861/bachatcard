"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [kind, setKind] = useState<"sawal" | "ghalti">("ghalti");

  const inputClass =
    "w-full rounded-xl border border-sage bg-cream px-4 py-3 text-[15px] font-medium text-ink outline-none transition placeholder:text-ink/40 focus:border-emerald";

  if (sent) {
    return (
      <div className="rounded-3xl border border-sage bg-mint/60 px-6 py-12 text-center" role="status">
        <CheckCircle2 size={44} className="mx-auto text-emerald" aria-hidden="true" />
        <p className="mt-4 font-display text-2xl font-bold text-ink">Shukriya! Paigham mil gaya.</p>
        <p className="mx-auto mt-2 max-w-md text-ink/65">
          {kind === "ghalti"
            ? "Hum deal ko bank ki official website se dobara check karein ge aur ghalti ho to theek kar dein ge."
            : "Hum jald jawab dein ge. Tab tak deals dekhein aur bachat karein."}
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-6 rounded-full border-2 border-pine px-6 py-3 font-bold text-pine transition hover:bg-pine hover:text-cream"
        >
          Aik aur paigham bhejein
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="rounded-3xl border border-sage bg-paper p-6 shadow-[0_18px_40px_-24px_rgba(6,63,39,0.35)] sm:p-8"
    >
      <fieldset>
        <legend className="text-[12px] font-black uppercase tracking-wide text-ink/45">
          Paigham ki qism
        </legend>
        <div className="mt-2 flex gap-2">
          {(
            [
              ["ghalti", "Ghalti report"],
              ["sawal", "Aam sawal"],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              onClick={() => setKind(value)}
              aria-pressed={kind === value}
              className={
                kind === value
                  ? "rounded-full bg-pine px-5 py-2.5 text-sm font-bold text-cream"
                  : "rounded-full border border-sage px-5 py-2.5 text-sm font-semibold text-ink/70 transition hover:border-emerald hover:text-emerald"
              }
            >
              {label}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-[12px] font-black uppercase tracking-wide text-ink/45">
            Aap ka naam
          </span>
          <input required name="name" autoComplete="name" placeholder="Masalan Ahmed Raza" className={inputClass} />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[12px] font-black uppercase tracking-wide text-ink/45">
            Email
          </span>
          <input
            required
            name="email"
            type="email"
            autoComplete="email"
            placeholder="aap@example.com"
            className={inputClass}
          />
        </label>
      </div>

      {kind === "ghalti" && (
        <label className="mt-4 block">
          <span className="mb-1.5 block text-[12px] font-black uppercase tracking-wide text-ink/45">
            Konsi deal / jagah?
          </span>
          <input
            name="deal"
            placeholder="Masalan Kababjees — Alfalah 50% wali deal"
            className={inputClass}
          />
        </label>
      )}

      <label className="mt-4 block">
        <span className="mb-1.5 block text-[12px] font-black uppercase tracking-wide text-ink/45">
          Paigham
        </span>
        <textarea
          required
          name="message"
          rows={5}
          placeholder={
            kind === "ghalti"
              ? "Kya ghalat hai? Counter par kya huwa, konsi branch, konsa din — jitni tafseel ho utna behtar."
              : "Apna sawal likhein…"
          }
          className={inputClass}
        />
      </label>

      <p className="mt-4 text-sm text-ink/55">
        Card number, CVV ya password yahan kabhi na likhein — hum kabhi nahi maangte.
      </p>

      <button
        type="submit"
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-pine px-8 py-4 font-bold text-cream shadow-lg shadow-pine/25 transition hover:bg-emerald"
      >
        Paigham bhejein <Send size={17} aria-hidden="true" />
      </button>
    </form>
  );
}
