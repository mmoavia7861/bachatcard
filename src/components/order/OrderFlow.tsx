"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  BadgePercent,
  Banknote,
  CheckCircle2,
  CreditCard,
  Info,
  Minus,
  Plus,
  ShoppingBasket,
} from "lucide-react";
import { usePrefs } from "@/lib/prefs";
import { DEMO_NOTE, postWithFallback } from "@/lib/client-store";
import type { MenuItem } from "@/lib/menus";
import {
  discountAmountFor,
  fmtDate,
  fmtRs,
  pickBestOffer,
  useTodayIso,
  type OrderOffer,
} from "./bestOffer";

type CartLine = { item: MenuItem; qty: number };

type PlacedOrder = {
  orderNumber: string;
  demo?: boolean;
  lines: CartLine[];
  subtotal: number;
  discountPercent: number;
  discountAmount: number;
  total: number;
  cardLabel: string | null;
  mine: boolean;
};

const inputClass =
  "w-full rounded-xl border border-sage bg-cream px-4 py-3 text-[15px] font-medium text-ink outline-none transition placeholder:text-ink/70 focus:border-emerald";
const labelClass = "mb-1.5 block text-[12px] font-black uppercase tracking-wide text-ink/70";

function QtyControl({
  qty,
  onChange,
  itemName,
  small = false,
}: {
  qty: number;
  onChange: (qty: number) => void;
  itemName: string;
  small?: boolean;
}) {
  const btn = small
    ? "flex h-7 w-7 items-center justify-center rounded-full transition"
    : "flex h-9 w-9 items-center justify-center rounded-full transition";
  if (qty === 0) {
    return (
      <button
        type="button"
        onClick={() => onChange(1)}
        aria-label={`${itemName} cart mein shamil karein`}
        className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-pine px-4 py-2 text-sm font-bold text-cream transition hover:bg-emerald"
      >
        <Plus size={16} aria-hidden="true" /> Shamil karein
      </button>
    );
  }
  return (
    <div className="inline-flex shrink-0 items-center gap-1 rounded-full border-2 border-pine bg-paper p-0.5">
      <button
        type="button"
        onClick={() => onChange(qty - 1)}
        aria-label={`${itemName} aik kam karein`}
        className={`${btn} text-pine hover:bg-mint`}
      >
        <Minus size={small ? 14 : 16} aria-hidden="true" />
      </button>
      <span className={`text-center font-black text-ink ${small ? "w-6 text-sm" : "w-8"}`} aria-live="polite">
        {qty}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(qty + 1, 20))}
        aria-label={`${itemName} aik aur shamil karein`}
        className={`${btn} bg-pine text-cream hover:bg-emerald`}
      >
        <Plus size={small ? 14 : 16} aria-hidden="true" />
      </button>
    </div>
  );
}

export default function OrderFlow({
  merchantSlug,
  merchantName,
  menu,
  menuNote,
  offers,
}: {
  merchantSlug: string;
  merchantName: string;
  menu: MenuItem[];
  menuNote: string;
  offers: OrderOffer[];
}) {
  const { ready, myCards } = usePrefs();
  const [qty, setQty] = useState<Record<number, number>>({});
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [errors, setErrors] = useState<{ name?: string; phone?: string; address?: string; cart?: string }>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const [apiError, setApiError] = useState("");
  const [placed, setPlaced] = useState<PlacedOrder | null>(null);

  const groups = useMemo(() => {
    const map = new Map<string, { item: MenuItem; index: number }[]>();
    menu.forEach((item, index) => {
      const list = map.get(item.category) ?? [];
      list.push({ item, index });
      map.set(item.category, list);
    });
    return [...map.entries()];
  }, [menu]);

  const lines: CartLine[] = useMemo(
    () =>
      menu
        .map((item, index) => ({ item, qty: qty[index] ?? 0 }))
        .filter((l) => l.qty > 0),
    [menu, qty]
  );
  const itemCount = lines.reduce((sum, l) => sum + l.qty, 0);
  const subtotal = lines.reduce((sum, l) => sum + l.item.price * l.qty, 0);

  const todayIso = useTodayIso();
  const picked = pickBestOffer(offers, ready ? myCards : [], subtotal, todayIso);
  const offer = picked?.offer ?? null;
  const discountAmount = offer ? discountAmountFor(subtotal, offer) : 0;
  const total = subtotal - discountAmount;
  const capHit =
    offer?.cap != null && Math.round((subtotal * offer.discount) / 100) > offer.cap;
  const overallBetter =
    picked?.mine && discountAmountFor(subtotal, picked.bestOverall) > discountAmount
      ? picked.bestOverall
      : null;

  const setItemQty = (index: number, next: number) =>
    setQty((prev) => ({ ...prev, [index]: Math.max(0, next) }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const nextErrors: typeof errors = {};
    if (lines.length === 0) nextErrors.cart = "Pehle menu se kuch select karein.";
    if (name.trim().length < 2) nextErrors.name = "Apna naam likhein.";
    const digits = phone.replace(/[\s-]/g, "");
    if (!/^(\+92|0)3\d{9}$/.test(digits))
      nextErrors.phone = "Sahi mobile number likhein — masalan 03xx-xxxxxxx.";
    if (address.trim().length < 10)
      nextErrors.address = "Mukammal address likhein taake delivery asaan ho.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("submitting");
    setApiError("");
    const cardLabel = offer ? `${offer.bankName} ${offer.cardName}` : null;
    try {
      const { mode, data } = await postWithFallback<{
        ok?: boolean;
        orderNumber?: string;
        error?: string;
      }>(
        `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/api/orders`,
        {
          merchantSlug,
          merchantName,
          items: lines.map((l) => ({ name: l.item.name, price: l.item.price, qty: l.qty })),
          subtotal,
          discountPercent: offer?.discount ?? 0,
          discountAmount,
          total,
          cardSlug: offer?.cardSlug ?? null,
          cardLabel,
          customer: { name: name.trim(), phone: phone.trim(), address: address.trim() },
          payment: "COD",
        },
        "bachatcard:orders"
      );
      const orderNumber =
        data.orderNumber ??
        (mode === "local" ? `DEMO-${subtotal}-${lines.reduce((n, l) => n + l.qty, 0)}` : undefined);
      if (data.ok && orderNumber) {
        setPlaced({
          orderNumber,
          demo: mode === "local",
          lines,
          subtotal,
          discountPercent: offer?.discount ?? 0,
          discountAmount,
          total,
          cardLabel,
          mine: picked?.mine ?? false,
        });
        setStatus("done");
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        setApiError(
          data.error ??
            "Order request nahi ja saki. Thodi der baad dobara koshish karein — aap ka cart mehfooz hai."
        );
        setStatus("error");
      }
    } catch {
      setApiError(
        "Internet ya server ka masla lagta hai. Dobara koshish karein — aap ka cart mehfooz hai."
      );
      setStatus("error");
    }
  }

  /* ------------------------- confirmation ------------------------- */
  if (status === "done" && placed) {
    return (
      <div className="mx-auto max-w-2xl">
        <div className="rounded-[32px] border border-sage bg-paper px-6 py-10 text-center shadow-[0_18px_40px_-24px_rgba(6,63,39,0.35)] sm:px-10" role="status">
          <CheckCircle2 size={52} className="mx-auto text-emerald" aria-hidden="true" />
          <h2 className="mt-4 font-display text-3xl font-black tracking-tight text-ink">
            Order request mil gayi!
          </h2>
          {placed.demo && (
            <p className="mx-auto mt-3 max-w-md rounded-2xl bg-gold/20 px-4 py-3 text-sm font-semibold text-[#6b4e00]">{DEMO_NOTE}</p>
          )}
          <p className="mt-2 text-ink/65">
            Aap ka order number hai{" "}
            <strong className="rounded-lg bg-mint px-2.5 py-1 font-black tracking-wide text-pine">
              {placed.orderNumber}
            </strong>
          </p>

          <div className="mt-7 rounded-2xl border border-sage bg-cream px-5 py-4 text-left">
            <ul className="space-y-1.5 text-[15px] text-ink/75">
              {placed.lines.map((l) => (
                <li key={l.item.name} className="flex items-baseline justify-between gap-3">
                  <span className="min-w-0">
                    {l.qty} × {l.item.name}
                  </span>
                  <span className="shrink-0 font-semibold">{fmtRs(l.item.price * l.qty)}</span>
                </li>
              ))}
            </ul>
            <dl className="mt-3 space-y-1.5 border-t border-dashed border-sage pt-3 text-[15px] text-ink/75">
              <div className="flex justify-between">
                <dt>Subtotal</dt>
                <dd className="font-semibold">{fmtRs(placed.subtotal)}</dd>
              </div>
              {placed.discountAmount > 0 && (
                <div className="flex justify-between text-emerald">
                  <dt>Card discount ({placed.discountPercent}% off)</dt>
                  <dd className="font-bold">− {fmtRs(placed.discountAmount)}</dd>
                </div>
              )}
              <div className="flex justify-between text-lg font-black text-ink">
                <dt>Total (COD)</dt>
                <dd>{fmtRs(placed.total)}</dd>
              </div>
            </dl>
          </div>

          {placed.discountAmount > 0 && placed.cardLabel && (
            <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-gold/25 px-5 py-2.5 font-black text-[#6b4e00]">
              <BadgePercent size={18} aria-hidden="true" />
              Aap ki bachat: {fmtRs(placed.discountAmount)} ({placed.discountPercent}% off,{" "}
              {placed.cardLabel})
              {!placed.mine && <span className="font-bold">— ye card ho to</span>}
            </p>
          )}

          <div className="mt-7 rounded-2xl bg-mint/60 px-5 py-4 text-left leading-relaxed text-ink/70">
            <h3 className="font-display text-lg font-bold text-ink">Aage kya hoga?</h3>
            <ol className="mt-2 list-decimal space-y-1.5 pl-5">
              <li>Ye sirf order <strong>request</strong> hai — restaurant se confirmation ke baad hi order pakka hoga.</li>
              <li>Confirmation par qeematein aur card discount dobara confirm honge. {menuNote}</li>
              <li>Payment delivery par cash (COD) hogi. BachatCard abhi delivery network nahi chalata, is liye delivery ka waqt restaurant hi bataye ga.</li>
            </ol>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href={`/merchants/${merchantSlug}`}
              className="rounded-full bg-pine px-7 py-3.5 font-black text-cream transition hover:bg-emerald"
            >
              {merchantName} ki deals dekhein
            </Link>
            <button
              type="button"
              onClick={() => {
                setQty({});
                setPlaced(null);
                setStatus("idle");
              }}
              className="rounded-full border-2 border-pine px-7 py-3.5 font-bold text-pine transition hover:bg-pine hover:text-cream"
            >
              Naya order karein
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* --------------------------- order flow -------------------------- */
  return (
    <div className="pb-28 lg:pb-0">
      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_380px]">
        {/* menu */}
        <div>
          <p className="flex items-start gap-2 rounded-2xl border border-gold/60 bg-gold/15 px-4 py-3 text-sm font-semibold leading-relaxed text-[#6b4e00]">
            <Info size={17} className="mt-0.5 shrink-0" aria-hidden="true" />
            <span>
              {menuNote} Ye order request hai; restaurant se confirmation ke baad hi pakka hoga.
              BachatCard abhi delivery network nahi chalata.
            </span>
          </p>

          {groups.map(([category, items]) => (
            <section key={category} className="mt-10" aria-label={category}>
              <h2 className="flex items-center gap-3 font-display text-2xl font-black tracking-tight text-ink">
                {category}
                <span className="h-px flex-1 bg-sage" aria-hidden="true" />
              </h2>
              <ul className="mt-4 divide-y divide-sage/70 overflow-hidden rounded-3xl border border-sage bg-paper">
                {items.map(({ item, index }) => (
                  <li key={item.name} className="flex items-center gap-4 px-5 py-4">
                    <div className="min-w-0 flex-1">
                      <p className="font-bold text-ink">{item.name}</p>
                      {item.desc && (
                        <p className="mt-0.5 text-sm leading-relaxed text-ink/70">{item.desc}</p>
                      )}
                      <p className="mt-1 font-black text-emerald">{fmtRs(item.price)}</p>
                    </div>
                    <QtyControl
                      qty={qty[index] ?? 0}
                      onChange={(next) => setItemQty(index, next)}
                      itemName={item.name}
                    />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        {/* cart + checkout */}
        <aside id="checkout" className="scroll-mt-36 lg:sticky lg:top-32">
          <form
            onSubmit={submit}
            noValidate
            className="rounded-[28px] border border-sage bg-paper p-6 shadow-[0_18px_40px_-24px_rgba(6,63,39,0.35)]"
          >
            <h2 className="flex items-center gap-2 font-display text-2xl font-black tracking-tight text-ink">
              <ShoppingBasket size={22} className="text-emerald" aria-hidden="true" />
              Aap ka cart
              {itemCount > 0 && (
                <span className="rounded-full bg-mint px-2.5 py-0.5 text-sm font-black text-emerald">
                  {itemCount} {itemCount === 1 ? "item" : "items"}
                </span>
              )}
            </h2>

            {lines.length === 0 ? (
              <p className="mt-4 rounded-2xl bg-cream px-4 py-5 text-center font-semibold text-ink/70">
                Abhi kuch select nahi kiya — menu se apni pasand shamil karein.
              </p>
            ) : (
              <ul className="mt-4 space-y-3">
                {lines.map((l) => {
                  const index = menu.indexOf(l.item);
                  return (
                    <li key={l.item.name} className="flex items-center gap-3">
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[15px] font-bold text-ink">{l.item.name}</p>
                        <p className="text-sm text-ink/70">{fmtRs(l.item.price)} fi item</p>
                      </div>
                      <QtyControl
                        small
                        qty={l.qty}
                        onChange={(next) => setItemQty(index, next)}
                        itemName={l.item.name}
                      />
                      <span className="w-20 shrink-0 text-right font-black text-ink">
                        {fmtRs(l.item.price * l.qty)}
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
            {errors.cart && (
              <p className="mt-2 text-sm font-bold text-clay" role="alert">{errors.cart}</p>
            )}

            {/* discount */}
            <div className="mt-5 rounded-2xl bg-mint/60 px-4 py-4">
              {!ready ? (
                <p className="text-sm font-semibold text-ink/70">Aap ke cards load ho rahe hain…</p>
              ) : offer ? (
                <>
                  <p className="flex items-center gap-1.5 text-[12px] font-black uppercase tracking-wide text-emerald">
                    <BadgePercent size={15} aria-hidden="true" />
                    {picked?.mine ? "Aap ke card par" : "Sab se best card — ye card ho to"}
                  </p>
                  <p className="mt-1.5 font-display text-lg font-black leading-snug text-ink">
                    {offer.discount}% off — {offer.bankName} {offer.cardName}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-ink/70">
                    {offer.cap
                      ? `Cap ${fmtRs(offer.cap)} per bill${capHit ? " — cap lag gaya hai, is se zyada bachat nahi hogi" : ""}.`
                      : "Cap bank ne nahi diya — bank se confirm karein."}{" "}
                    Din: {offer.days}.{" "}
                    {offer.expiry
                      ? `Expiry ${fmtDate(offer.expiry)}.`
                      : "Expiry bank se confirm karein."}
                  </p>
                  {overallBetter && (
                    <p className="mt-2 text-sm font-semibold text-ink/65">
                      Waise sab se best card {overallBetter.bankName} {overallBetter.cardName} par{" "}
                      {overallBetter.discount}% off hai — wo card ho to bachat aur zyada hogi.
                    </p>
                  )}
                </>
              ) : (
                <p className="text-sm font-semibold leading-relaxed text-ink/65">
                  Is jagah is waqt koi card offer nahi mili — total baghair discount ke hoga.
                </p>
              )}
              {ready && myCards.length === 0 && (
                <p className="mt-2.5 text-sm font-semibold text-ink/65">
                  Apne cards select karein taake aap ke card ki bachat khud lag jaye:{" "}
                  <Link href="/mere-cards" className="font-black text-emerald hover:underline">
                    Mere Cards →
                  </Link>
                </p>
              )}
            </div>

            {/* totals */}
            <dl className="mt-5 space-y-1.5 border-t border-dashed border-sage pt-4 text-[15px] text-ink/75">
              <div className="flex justify-between">
                <dt>Subtotal</dt>
                <dd className="font-semibold">{fmtRs(subtotal)}</dd>
              </div>
              {offer && (
                <div className="flex justify-between text-emerald">
                  <dt>
                    Discount ({offer.discount}% off
                    {offer.cap ? `, cap ${fmtRs(offer.cap)}` : ""})
                  </dt>
                  <dd className="font-bold">− {fmtRs(discountAmount)}</dd>
                </div>
              )}
              <div className="flex items-baseline justify-between pt-1 text-xl font-black text-ink">
                <dt>Total</dt>
                <dd>{fmtRs(total)}</dd>
              </div>
              <p className="text-[13px] leading-relaxed text-ink/70">
                Delivery charges shamil nahi — restaurant confirmation par bataye ga. {menuNote}
              </p>
            </dl>

            {/* checkout form */}
            <div className="mt-6 space-y-4 border-t border-sage pt-6">
              <h3 className="font-display text-xl font-black tracking-tight text-ink">
                Delivery ki tafseel
              </h3>
              <label className="block">
                <span className={labelClass}>Aap ka naam</span>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                  placeholder="Masalan Ahmed Raza"
                  className={inputClass}
                  aria-invalid={!!errors.name}
                />
                {errors.name && <span className="mt-1 block text-sm font-bold text-clay">{errors.name}</span>}
              </label>
              <label className="block">
                <span className={labelClass}>Mobile number</span>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="03xx-xxxxxxx"
                  className={inputClass}
                  aria-invalid={!!errors.phone}
                />
                {errors.phone && <span className="mt-1 block text-sm font-bold text-clay">{errors.phone}</span>}
              </label>
              <label className="block">
                <span className={labelClass}>Mukammal address</span>
                <textarea
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  autoComplete="street-address"
                  rows={3}
                  placeholder="Ghar number, gali, ilaqa, sheher — koi mashhoor jagah qareeb ho to wo bhi"
                  className={`${inputClass} resize-none`}
                  aria-invalid={!!errors.address}
                />
                {errors.address && (
                  <span className="mt-1 block text-sm font-bold text-clay">{errors.address}</span>
                )}
              </label>

              <fieldset>
                <legend className={labelClass}>Payment</legend>
                <div className="space-y-2">
                  <label className="flex cursor-pointer items-center gap-3 rounded-xl border-2 border-emerald bg-mint/50 px-4 py-3">
                    <input type="radio" name="payment" value="COD" defaultChecked className="accent-[#0b6b3a]" />
                    <Banknote size={19} className="shrink-0 text-emerald" aria-hidden="true" />
                    <span className="font-bold text-ink">
                      Cash on Delivery (COD)
                      <span className="block text-sm font-semibold text-ink/70">
                        Paise khana milne par dein
                      </span>
                    </span>
                  </label>
                  <label className="flex cursor-not-allowed items-center gap-3 rounded-xl border border-sage bg-cream px-4 py-3 opacity-60">
                    <input type="radio" name="payment" value="card" disabled />
                    <CreditCard size={19} className="shrink-0 text-ink/70" aria-hidden="true" />
                    <span className="font-bold text-ink/70">
                      Card / online payment
                      <span className="block text-sm font-semibold text-ink/70">Jald aa raha hai</span>
                    </span>
                  </label>
                </div>
              </fieldset>
            </div>

            {status === "error" && (
              <p
                className="mt-5 flex items-start gap-2 rounded-2xl border border-clay/40 bg-clay/10 px-4 py-3 text-sm font-bold leading-relaxed text-clay"
                role="alert"
              >
                <AlertTriangle size={17} className="mt-0.5 shrink-0" aria-hidden="true" />
                {apiError}
              </p>
            )}

            <button
              type="submit"
              disabled={status === "submitting" || lines.length === 0}
              className="mt-6 w-full rounded-full bg-gold px-7 py-4 text-lg font-black text-[#3a2a00] shadow-lg shadow-gold/30 transition hover:bg-[#ffc61a] disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
            >
              {status === "submitting"
                ? "Order request bhej rahe hain…"
                : lines.length === 0
                  ? "Pehle kuch select karein"
                  : `Order request bhejein — ${fmtRs(total)}`}
            </button>
            <p className="mt-3 text-center text-[13px] leading-relaxed text-ink/70">
              Ye order request hai; restaurant se confirmation ke baad hi pakka hoga. BachatCard
              abhi delivery network nahi chalata.
            </p>
          </form>
        </aside>
      </div>

      {/* mobile sticky bottom bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-sage bg-cream/95 px-4 py-3 backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-7xl items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold text-ink/70">
              {itemCount === 0
                ? "Cart khaali hai"
                : `${itemCount} ${itemCount === 1 ? "item" : "items"}${discountAmount > 0 ? ` • bachat ${fmtRs(discountAmount)}` : ""}`}
            </p>
            <p className="font-display text-xl font-black leading-tight text-ink">{fmtRs(total)}</p>
          </div>
          <a
            href="#checkout"
            aria-disabled={lines.length === 0}
            className={`shrink-0 rounded-full px-6 py-3.5 font-black transition ${
              lines.length === 0
                ? "pointer-events-none bg-sage text-ink/70"
                : "bg-gold text-[#3a2a00] shadow-lg shadow-gold/30"
            }`}
          >
            Checkout
          </a>
        </div>
      </div>
    </div>
  );
}
