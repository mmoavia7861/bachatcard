"use client";

/**
 * Ghalti report button + modal — har deal card aur merchant page par.
 * Report /api/reports par save hoti hai; hum bank ki website se dobara
 * check kar ke deal theek karte hain.
 */

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Flag, X } from "lucide-react";
import { DEMO_NOTE, postWithFallback } from "@/lib/client-store";

const REASONS = [
  { value: "deal-ghalat", label: "Deal ki maloomat ghalat hai" },
  { value: "deal-khatam", label: "Ye deal khatam ho gayi hai" },
  { value: "cap-ghalat", label: "Cap ya din ghalat likha hai" },
  { value: "discount-na-mila", label: "Counter par discount nahi mila" },
  { value: "aur", label: "Koi aur baat" },
] as const;

export default function ReportButton({
  offerId,
  merchantSlug,
  merchantName,
  compact = false,
}: {
  offerId?: string;
  merchantSlug: string;
  merchantName: string;
  compact?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState<string>("deal-ghalat");
  const [detail, setDetail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [demo, setDemo] = useState(false);
  const [error, setError] = useState("");
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    dialogRef.current?.querySelector<HTMLElement>("input, textarea, button")?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const submit = async () => {
    setState("sending");
    setError("");
    try {
      const { mode, data } = await postWithFallback<{ ok: boolean; error?: string }>(
        `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/api/reports`,
        { offerId, merchantSlug, reason, detail },
        "bachatcard:reports"
      );
      if (!data.ok) throw new Error(data.error ?? "Report nahi gayi.");
      setDemo(mode === "local");
      setState("done");
    } catch (err) {
      setState("error");
      setError(err instanceof Error ? err.message : "Report nahi gayi, dobara koshish karein.");
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setOpen(true);
          setState("idle");
        }}
        className={
          compact
            ? "inline-flex items-center gap-1 text-[12px] font-semibold text-ink/70 transition hover:text-clay"
            : "inline-flex items-center gap-2 rounded-full border border-sage bg-paper px-5 py-2.5 text-sm font-bold text-ink/70 transition hover:border-clay hover:text-clay"
        }
        aria-haspopup="dialog"
      >
        <Flag size={compact ? 13 : 15} aria-hidden="true" />
        Ghalti report karein
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[80] flex items-end justify-center bg-ink/55 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          onClick={() => setOpen(false)}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={`${merchantName} ki deal report karein`}
            className="max-h-[92dvh] w-full max-w-md overflow-y-auto rounded-t-[28px] bg-paper p-6 shadow-2xl sm:rounded-[28px] sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl font-black text-ink">
                  Deal ghalat lagi?
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-ink/70">
                  {merchantName} ki deal ke baare mein batayein — hum bank ki website se
                  dobara check kar ke theek karein ge.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Band karein"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-sage text-ink/70 transition hover:border-clay hover:text-clay"
              >
                <X size={17} aria-hidden="true" />
              </button>
            </div>

            {state === "done" ? (
              <div className="mt-6 rounded-2xl bg-mint p-5 text-center">
                <CheckCircle2 size={36} className="mx-auto text-emerald" aria-hidden="true" />
                <p className="mt-3 font-display text-xl font-bold text-ink">Shukriya!</p>
                {demo && <p className="mt-2 text-sm font-semibold text-ink/70">{DEMO_NOTE}</p>}
                <p className="mt-1 text-sm leading-relaxed text-ink/65">
                  Aap ki report mil gayi hai. Hum deal dobara check karein ge — aap jaisay
                  users hi data sahi rakhte hain.
                </p>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="mt-4 rounded-full bg-pine px-6 py-2.5 font-bold text-cream transition hover:bg-emerald"
                >
                  Theek hai
                </button>
              </div>
            ) : (
              <>
                <fieldset className="mt-5 space-y-2">
                  <legend className="sr-only">Report ki wajah</legend>
                  {REASONS.map((r) => (
                    <label
                      key={r.value}
                      className={`flex cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 text-sm font-semibold transition ${
                        reason === r.value
                          ? "border-emerald bg-mint text-ink"
                          : "border-sage bg-cream text-ink/70 hover:border-emerald"
                      }`}
                    >
                      <input
                        type="radio"
                        name="report-reason"
                        value={r.value}
                        checked={reason === r.value}
                        onChange={() => setReason(r.value)}
                        className="h-4 w-4 accent-[#0b6b3a]"
                      />
                      {r.label}
                    </label>
                  ))}
                </fieldset>

                <label className="mt-4 block">
                  <span className="mb-1.5 block text-[12px] font-black uppercase tracking-wide text-ink/70">
                    Tafseel (optional)
                  </span>
                  <textarea
                    value={detail}
                    onChange={(e) => setDetail(e.target.value)}
                    rows={3}
                    maxLength={500}
                    placeholder="Masalan: kal gaya tha, counter par kaha offer khatam ho gayi hai…"
                    className="w-full rounded-2xl border border-sage bg-cream px-4 py-3 text-sm font-medium text-ink outline-none transition placeholder:text-ink/70 focus:border-emerald"
                  />
                </label>

                {state === "error" && (
                  <p role="alert" className="mt-3 rounded-xl bg-clay/10 px-4 py-3 text-sm font-semibold text-clay">
                    {error}
                  </p>
                )}

                <button
                  type="button"
                  onClick={submit}
                  disabled={state === "sending"}
                  className="mt-5 w-full rounded-full bg-pine py-3.5 font-black text-cream transition hover:bg-emerald disabled:opacity-60"
                >
                  {state === "sending" ? "Bhej rahe hain…" : "Report bhejein"}
                </button>
                <p className="mt-3 text-center text-[12px] text-ink/70">
                  Naam ya number nahi maanga jata — report gum-naam hai.
                </p>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
