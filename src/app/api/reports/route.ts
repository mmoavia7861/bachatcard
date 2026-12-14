import { appendRecord } from "@/lib/store";
import { merchantBySlug } from "@/lib/data";

/** Ghalti report — user batata hai deal ghalat/khatam hai, hum dobara check karte hain. */

const REASONS = new Set([
  "deal-ghalat",
  "deal-khatam",
  "cap-ghalat",
  "discount-na-mila",
  "aur",
]);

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
    return Response.json({ ok: false, error: "Jagah nahi mili." }, { status: 400 });
  }

  const reason = typeof body.reason === "string" ? body.reason : "";
  if (!REASONS.has(reason)) {
    return Response.json({ ok: false, error: "Wajah select karein." }, { status: 400 });
  }

  const detail =
    typeof body.detail === "string" ? body.detail.trim().slice(0, 500) : "";
  const offerId =
    typeof body.offerId === "string" ? body.offerId.slice(0, 120) : null;

  await appendRecord("reports", {
    id: `report-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
    offerId,
    merchantSlug,
    merchantName: merchant.name,
    reason,
    detail,
    status: "new",
    createdAt: new Date().toISOString(),
  });

  return Response.json({ ok: true });
}
