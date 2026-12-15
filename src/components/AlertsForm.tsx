"use client";

/**
 * Deal alerts subscribe form — homepage section aur /alerts page dono par.
 * Sachai: abhi sirf subscription save hoti hai, messages bhejna live nahi.
 * Copy mein ye baat saaf likhi hai — jhoota waada nahi.
 */

import { useState } from "react";
import { BellRing, CheckCircle2, Mail, MessageCircle } from "lucide-react";
import { banks, categories, cities, offersByBank, offersInCity } from "@/lib/data";
import { DEMO_NOTE, postWithFallback } from "@/lib/client-store";

type Status = "idle" | "sending" | "done" | "error";

export default function AlertsForm({ dark = false }: { dark?: boolean }) {
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [selBanks, setSelBanks] = useState<string[]>([]);
  const [selCats, setSelCats] = useState<string[]>([]);
  const [selCities, setSelCities] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [demo, setDemo] = useState(false);

  const toggle = (
    list: string[],
    setList: (v: string[]) => void,
    slug: string
  ) => setList(list.includes(slug) ? list.filter((s) => s !== slug) : [...list, slug]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setError("");
    try {
      const { mode, data } = await postWithFallback<{ ok: boolean; error?: string }>(
        `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/api/alerts`,
        {
          email: email.trim() || undefined,
          whatsapp: whatsapp.trim() || undefined,
          banks: selBanks,
          categories: selCats,
          cities: selCities,
        },
        "bachatcard:alerts"
      );
      if (!data.ok) throw new Error(data.error ?? "Subscription save nahi hui.");
      setDemo(mode === "local");
      setStatus("done");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Subscription save nahi hui, dobara koshish karein.");
    }
  };

  const labelCls = `mb-1.5 block text-[12px] font-black uppercase tracking-wide ${
    dark ? "text-cream/60" : "text-ink/70"
  }`;
  const inputCls = `w-full rounded-2xl border px-4 py-3 text-[15px] font-medium outline-none transition ${
    dark
      ? "border-white/20 bg-white/10 text-cream placeholder:text-cream/65 focus:border-gold"
      : "border-sage bg-cream text-ink placeholder:text-ink/70 focus:border-emerald"
  }`;
  const chip = (active: boolean) =>
    active
      ? "rounded-full bg-gold px-3.5 py-1.5 text-[13px] font-black text-[#3a2a00] transition"
      : dark
        ? "rounded-full border border-white/25 px-3.5 py-1.5 text-[13px] font-semibold text-cream/80 transition hover:border-gold hover:text-gold"
        : "rounded-full border border-sage px-3.5 py-1.5 text-[13px] font-semibold text-ink/70 transition hover:border-emerald hover:text-emerald";

  if (status === "done") {
    return (
      <div
        role="status"
        className={`rounded-3xl p-6 text-center sm:p-8 ${dark ? "bg-white/10" : "bg-mint"}`}
      >
        <CheckCircle2 size={40} className={`mx-auto ${dark ? "text-gold" : "text-emerald"}`} aria-hidden="true" />
        <p className={`mt-3 font-display text-2xl font-black ${dark ? "text-cream" : "text-ink"}`}>
          Subscription save ho gayi!
        </p>
        <p className={`mx-auto mt-2 max-w-md leading-relaxed ${dark ? "text-cream/70" : "text-ink/65"}`}>
          Jab alerts bhejna shuru hoga, aap ko sab se pehle khabar milegi — nayi deals aur
          khatam honay wali deals ki. Spam bilkul nahi, aur kabhi bhi band kar sakte hain.
        </p>
        {demo && <p className="mx-auto mt-3 max-w-md text-sm font-semibold">{DEMO_NOTE}</p>}
      </div>
    );
  }

  const topBanks = banks.filter((b) => offersByBank(b.slug).length > 0);
  const topCities = cities
    .map((c) => ({ ...c, count: offersInCity(c.slug).length }))
    .filter((c) => c.count > 0)
    .sort((a, b) => b.count - a.count)
    .slice(0, 12);

  return (
    <form onSubmit={submit} noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className={labelCls}>
            <Mail size={13} className="mr-1 inline" aria-hidden="true" /> Email
          </span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="aap@example.com"
            autoComplete="email"
            className={inputCls}
          />
        </label>
        <label className="block">
          <span className={labelCls}>
            <MessageCircle size={13} className="mr-1 inline" aria-hidden="true" /> WhatsApp number
          </span>
          <input
            type="tel"
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            placeholder="0300-1234567"
            autoComplete="tel"
            className={inputCls}
          />
        </label>
      </div>
      <p className={`mt-2 text-[13px] font-semibold ${dark ? "text-cream/55" : "text-ink/70"}`}>
        Email ya WhatsApp — kam az kam aik dein. Dono dein to dono par khabar milegi.
      </p>

      <div className="mt-6">
        <span className={labelCls}>Kin banks ki deals? (khaali = sab)</span>
        <div className="flex flex-wrap gap-2">
          {topBanks.map((b) => (
            <button
              key={b.slug}
              type="button"
              aria-pressed={selBanks.includes(b.slug)}
              onClick={() => toggle(selBanks, setSelBanks, b.slug)}
              className={chip(selBanks.includes(b.slug))}
            >
              {b.short}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5">
        <span className={labelCls}>Kin cheezon par? (khaali = sab)</span>
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c.slug}
              type="button"
              aria-pressed={selCats.includes(c.slug)}
              onClick={() => toggle(selCats, setSelCats, c.slug)}
              className={chip(selCats.includes(c.slug))}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5">
        <span className={labelCls}>Kin shehron mein? (khaali = sab)</span>
        <div className="flex flex-wrap gap-2">
          {topCities.map((c) => (
            <button
              key={c.slug}
              type="button"
              aria-pressed={selCities.includes(c.slug)}
              onClick={() => toggle(selCities, setSelCities, c.slug)}
              className={chip(selCities.includes(c.slug))}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      {status === "error" && (
        <p role="alert" className="mt-4 rounded-xl bg-clay/15 px-4 py-3 text-sm font-semibold text-clay">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-8 py-4 font-black text-[#3a2a00] shadow-lg shadow-gold/30 transition hover:bg-[#ffc61a] disabled:opacity-60 sm:w-auto"
      >
        <BellRing size={18} aria-hidden="true" />
        {status === "sending" ? "Save ho raha hai…" : "Deal alerts on karein"}
      </button>
      <p className={`mt-3 text-[13px] leading-relaxed ${dark ? "text-cream/55" : "text-ink/70"}`}>
        Sachi baat: alerts bhejna abhi live nahi hai — abhi sirf aap ki subscription save
        hoti hai. Jab system chalu hoga, tab hi pehla message aayega. Kabhi bhi{" "}
        <a href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/alerts#band-karein`} className="font-bold underline">
          alerts band
        </a>{" "}
        kar sakte hain.
      </p>
    </form>
  );
}
