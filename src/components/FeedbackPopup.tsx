"use client";

/**
 * Feedback / review popup — website istemal karne ke baad polite tareeqay se
 * raaye maangta hai.
 *
 * Trigger: site par ~45 second guzar jayein YA 3+ pages dekh liye jayein,
 * jo pehle ho. Aik browser mein 30 din mein sirf aik dafa (localStorage).
 * /admin par kabhi nahi, page load par content block nahi karta.
 * Test ke liye URL mein ?feedback=1 lagane se foran khul jata hai.
 *
 * Save: /api/feedback (server hosting) — static hosting par localStorage
 * fallback, jo admin panel ke Feedback inbox mein nazar aata hai.
 */

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { CheckCircle2, Star, X } from "lucide-react";
import { postWithFallback } from "@/lib/client-store";

const SEEN_KEY = "bachatcard:feedback-popup-seen";
const VISITED_KEY = "bachatcard:feedback-visited-pages";
const THIRTY_DAYS = 30 * 24 * 60 * 60 * 1000;
const DELAY_MS = 45_000;

const CHIPS = [
  { value: "deals-achi", label: "Deals achi hain" },
  { value: "website-tez", label: "Website tez hai" },
  { value: "deal-na-mili", label: "Deal nahi mili" },
  { value: "kuch-ghalat", label: "Kuch ghalat hai" },
] as const;

function recentlySeen(): boolean {
  try {
    const raw = localStorage.getItem(SEEN_KEY);
    if (!raw) return false;
    const ts = Number(raw);
    return Number.isFinite(ts) && Date.now() - ts < THIRTY_DAYS;
  } catch {
    return false;
  }
}

function markSeen() {
  try {
    localStorage.setItem(SEEN_KEY, String(Date.now()));
  } catch {
    /* localStorage band ho to popup dobara aa sakta hai — koi nuqsan nahi */
  }
}

export default function FeedbackPopup() {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false); // slide-up animation ke liye
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [chips, setChips] = useState<string[]>([]);
  const [text, setText] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const shownRef = useRef(false);

  const isAdmin = pathname === "/admin" || pathname.startsWith("/admin/");

  // Trigger: 45 second ya 3+ pages — jo pehle ho.
  useEffect(() => {
    if (isAdmin || shownRef.current) return;

    const force =
      typeof window !== "undefined" &&
      new URLSearchParams(window.location.search).get("feedback") === "1";
    if (force) {
      shownRef.current = true;
      const t = setTimeout(() => setOpen(true), 50);
      return () => clearTimeout(t);
    }
    if (recentlySeen()) return;

    // Is session mein dekhe gaye pages ginain (alag alag pages).
    let visited: string[] = [];
    try {
      visited = JSON.parse(sessionStorage.getItem(VISITED_KEY) ?? "[]") as string[];
      if (!visited.includes(pathname)) {
        visited.push(pathname);
        sessionStorage.setItem(VISITED_KEY, JSON.stringify(visited));
      }
    } catch {
      visited = [pathname];
    }
    if (visited.length >= 3) {
      shownRef.current = true;
      const t = setTimeout(() => setOpen(true), 1200);
      return () => clearTimeout(t);
    }

    const t = setTimeout(() => {
      if (!recentlySeen()) {
        shownRef.current = true;
        setOpen(true);
      }
    }, DELAY_MS);
    return () => clearTimeout(t);
  }, [pathname, isAdmin]);

  // Slide-up animation + Escape se band.
  useEffect(() => {
    if (!open) return;
    const raf = requestAnimationFrame(() => setVisible(true));
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function dismiss() {
    markSeen();
    setVisible(false);
    setTimeout(() => setOpen(false), 250);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (rating === 0 && chips.length === 0 && !text.trim()) {
      setError("Pehle star dein ya koi option chunein.");
      return;
    }
    setState("sending");
    setError("");
    try {
      const { data } = await postWithFallback<{ ok: boolean; error?: string }>(
        `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/api/feedback`,
        {
          rating: rating || null,
          chips,
          text: text.trim(),
          name: name.trim(),
          phone: phone.trim(),
          page: window.location.pathname,
        },
        "bachatcard:feedback"
      );
      if (!data.ok) throw new Error(data.error ?? "Feedback nahi gaya, dobara koshish karein.");
      markSeen();
      setState("done");
      setTimeout(() => {
        setVisible(false);
        setTimeout(() => setOpen(false), 250);
      }, 2600);
    } catch (err) {
      setState("error");
      setError(err instanceof Error ? err.message : "Feedback nahi gaya, dobara koshish karein.");
    }
  }

  if (!open || isAdmin) return null;

  const inputCls =
    "w-full rounded-xl border border-sage bg-paper px-3 py-2 text-sm outline-none focus:border-emerald";

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 flex justify-center px-3 pb-3 sm:justify-end sm:px-6 sm:pb-6"
      role="dialog"
      aria-modal="false"
      aria-label="Feedback dein"
    >
      <div
        className={`w-full max-w-md rounded-3xl border border-sage bg-cream p-5 shadow-[0_28px_60px_-20px_rgba(6,63,39,0.45)] transition-all duration-300 ${
          visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        }`}
      >
        {state === "done" ? (
          <div className="py-4 text-center">
            <CheckCircle2 className="mx-auto text-emerald" size={44} aria-hidden="true" />
            <h2 className="mt-3 font-display text-2xl font-bold text-pine">Shukriya!</h2>
            <p className="mt-1 text-sm text-ink/70">
              Aap ki raaye mil gayi hai. BachatCard ko behtar banane mein madad milegi.
            </p>
          </div>
        ) : (
          <form onSubmit={submit}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-2xl font-bold text-pine">BachatCard kaisa laga?</h2>
                <p className="mt-0.5 text-sm text-ink/65">
                  Aik minute ki raaye — website behtar banane ke liye.
                </p>
              </div>
              <button
                type="button"
                onClick={dismiss}
                aria-label="Band karein"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-sage bg-paper text-ink/70 transition hover:border-clay hover:text-clay"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 flex items-center gap-1" role="radiogroup" aria-label="Star rating">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  role="radio"
                  aria-checked={rating === n}
                  aria-label={`${n} star`}
                  onClick={() => setRating(n)}
                  onMouseEnter={() => setHover(n)}
                  onMouseLeave={() => setHover(0)}
                  className="flex h-11 w-11 items-center justify-center transition hover:scale-110"
                >
                  <Star
                    size={34}
                    aria-hidden="true"
                    className={
                      (hover || rating) >= n
                        ? "fill-gold text-gold-deep"
                        : "fill-sage/40 text-sage"
                    }
                  />
                </button>
              ))}
              {rating > 0 && (
                <span className="ml-2 text-sm font-bold text-pine">{rating}/5</span>
              )}
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {CHIPS.map((c) => {
                const active = chips.includes(c.value);
                return (
                  <button
                    key={c.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() =>
                      setChips(active ? chips.filter((x) => x !== c.value) : [...chips, c.value])
                    }
                    className={`min-h-10 rounded-full px-3.5 py-2 text-sm font-semibold transition ${
                      active
                        ? "bg-pine text-cream"
                        : "border border-sage bg-paper text-ink/75 hover:border-emerald"
                    }`}
                  >
                    {c.label}
                  </button>
                );
              })}
            </div>

            <textarea
              className={`${inputCls} mt-4`}
              rows={3}
              maxLength={1000}
              placeholder="Apni raaye likhein (optional)"
              value={text}
              onChange={(e) => setText(e.target.value)}
              aria-label="Apni raaye likhein"
            />
            <div className="mt-3 grid grid-cols-2 gap-2">
              <input
                className={inputCls}
                maxLength={80}
                placeholder="Naam (optional)"
                value={name}
                onChange={(e) => setName(e.target.value)}
                aria-label="Naam (optional)"
                autoComplete="name"
              />
              <input
                className={inputCls}
                maxLength={30}
                placeholder="Phone (optional)"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                aria-label="Phone (optional)"
                autoComplete="tel"
                inputMode="tel"
              />
            </div>

            {error && (
              <p className="mt-3 text-sm font-semibold text-clay" role="alert">
                {error}
              </p>
            )}

            <div className="mt-4 flex items-center gap-2">
              <button
                type="submit"
                disabled={state === "sending"}
                className="flex-1 rounded-full bg-gold px-4 py-2.5 text-sm font-bold text-pine transition hover:brightness-105 disabled:opacity-50"
              >
                {state === "sending" ? "Bhej rahe hain…" : "Feedback bhejein"}
              </button>
              <button
                type="button"
                onClick={dismiss}
                className="rounded-full border border-sage bg-paper px-4 py-2.5 text-sm font-bold text-ink/70 transition hover:border-emerald"
              >
                Baad mein
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
