"use client";

/** Alerts band karna (unsubscribe) — email ya WhatsApp number se. */

import { useState } from "react";
import { BellOff, CheckCircle2 } from "lucide-react";
import { DEMO_NOTE, postWithFallback } from "@/lib/client-store";

export default function UnsubscribeForm() {
  const [contact, setContact] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const value = contact.trim();
    if (!value) {
      setStatus("error");
      setMessage("Email ya WhatsApp number likhein.");
      return;
    }
    setStatus("sending");
    try {
      const isEmail = value.includes("@");
      const { mode, data } = await postWithFallback<{ ok: boolean; removed?: number; error?: string }>(
        `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/api/alerts`,
        isEmail ? { email: value } : { whatsapp: value },
        "bachatcard:alerts-unsubscribe",
        "DELETE"
      );
      if (!data.ok) throw new Error(data.error ?? "Band nahi huwa.");
      if (mode === "local") {
        setStatus("done");
        setMessage(DEMO_NOTE);
        return;
      }
      setStatus("done");
      setMessage(
        data.removed
          ? "Alerts band kar diye gaye hain. Ab koi message nahi aayega."
          : "Is email/number par koi active subscription nahi mili — shayad pehle hi band hai."
      );
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Band nahi huwa, dobara koshish karein.");
    }
  };

  if (status === "done") {
    return (
      <div role="status" className="rounded-3xl bg-mint p-6 text-center">
        <CheckCircle2 size={36} className="mx-auto text-emerald" aria-hidden="true" />
        <p className="mt-3 font-display text-xl font-bold text-ink">Ho gaya</p>
        <p className="mt-1 text-ink/65">{message}</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-3 sm:flex-row">
      <label className="sr-only" htmlFor="unsubscribe-contact">
        Email ya WhatsApp number
      </label>
      <input
        id="unsubscribe-contact"
        type="text"
        value={contact}
        onChange={(e) => setContact(e.target.value)}
        placeholder="Email ya WhatsApp number likhein"
        className="min-w-0 flex-1 rounded-2xl border border-sage bg-cream px-4 py-3.5 text-[15px] font-medium text-ink outline-none transition placeholder:text-ink/40 focus:border-emerald"
      />
      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border-2 border-clay px-6 py-3.5 font-black text-clay transition hover:bg-clay hover:text-cream disabled:opacity-60"
      >
        <BellOff size={17} aria-hidden="true" />
        {status === "sending" ? "Band ho raha hai…" : "Alerts band karein"}
      </button>
      {status === "error" && (
        <p role="alert" className="text-sm font-semibold text-clay sm:basis-full">
          {message}
        </p>
      )}
    </form>
  );
}
