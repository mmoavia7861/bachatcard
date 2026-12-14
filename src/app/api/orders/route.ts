import { appendRecord, countRecords } from "@/lib/store";
import { merchantBySlug } from "@/lib/data";

/**
 * Order request save karna.
 * Ye live restaurant partnership nahi hai — order request record hoti hai,
 * confirmation restaurant se rabte ke baad hi pakki hogi (site par saaf likha hai).
 * Totals server par dobara ginay jate hain taake ghalat math save na ho.
 */

type OrderItem = { name: string; price: number; qty: number };

const PHONE_RE = /^(\+92|0)?3\d{2}-?\d{7}$/;

function isItem(v: unknown): v is OrderItem {
  if (typeof v !== "object" || v === null) return false;
  const o = v as Record<string, unknown>;
  return (
    typeof o.name === "string" &&
    o.name.trim().length > 0 &&
    o.name.length <= 120 &&
    typeof o.price === "number" &&
    Number.isFinite(o.price) &&
    o.price > 0 &&
    o.price <= 100000 &&
    typeof o.qty === "number" &&
    Number.isInteger(o.qty) &&
    o.qty >= 1 &&
    o.qty <= 50
  );
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ ok: false, error: "Ghalat request." }, { status: 400 });
  }

  const merchantSlug = typeof body.merchantSlug === "string" ? body.merchantSlug : "";
  const merchant = merchantBySlug(merchantSlug);
  if (!merchant) {
    return Response.json({ ok: false, error: "Restaurant nahi mila." }, { status: 400 });
  }

  const items = Array.isArray(body.items) ? body.items.filter(isItem) : [];
  if (!items.length || items.length > 40) {
    return Response.json(
      { ok: false, error: "Cart khaali hai — pehle kuch select karein." },
      { status: 400 }
    );
  }

  const customer =
    typeof body.customer === "object" && body.customer !== null
      ? (body.customer as Record<string, unknown>)
      : {};
  const name = typeof customer.name === "string" ? customer.name.trim() : "";
  const phone =
    typeof customer.phone === "string" ? customer.phone.trim().replace(/[\s()]/g, "") : "";
  const address = typeof customer.address === "string" ? customer.address.trim() : "";

  if (name.length < 2 || name.length > 80) {
    return Response.json({ ok: false, error: "Apna naam likhein." }, { status: 400 });
  }
  if (!PHONE_RE.test(phone)) {
    return Response.json(
      { ok: false, error: "Mobile number sahi likhein, masalan 0300-1234567." },
      { status: 400 }
    );
  }
  if (address.length < 8 || address.length > 300) {
    return Response.json(
      { ok: false, error: "Mukammal address likhein taake delivery ho sake." },
      { status: 400 }
    );
  }

  // Totals server par dobara ginain.
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const discountPercent =
    typeof body.discountPercent === "number" &&
    Number.isFinite(body.discountPercent) &&
    body.discountPercent >= 0 &&
    body.discountPercent <= 90
      ? body.discountPercent
      : 0;
  const cap =
    typeof body.cap === "number" && Number.isFinite(body.cap) && body.cap > 0
      ? body.cap
      : null;
  const discountAmount = Math.min(
    Math.round((subtotal * discountPercent) / 100),
    cap ?? Number.POSITIVE_INFINITY
  );
  const total = subtotal - discountAmount;

  const seq = (await countRecords("orders")) + 1;
  const orderNumber = `BC-${new Date().getFullYear()}-${String(seq).padStart(4, "0")}`;

  await appendRecord("orders", {
    id: orderNumber,
    merchantSlug,
    merchantName: merchant.name,
    items,
    subtotal,
    discountPercent,
    cap,
    discountAmount,
    total,
    cardSlug: typeof body.cardSlug === "string" ? body.cardSlug : null,
    cardLabel:
      typeof body.cardLabel === "string" ? body.cardLabel.slice(0, 160) : null,
    customer: { name, phone, address },
    payment: "COD",
    status: "request-received",
    createdAt: new Date().toISOString(),
  });

  return Response.json({ ok: true, orderNumber, subtotal, discountAmount, total });
}
