import { appendRecord } from "@/lib/store";
import { dbInsertReport } from "@/lib/db";
import { badRequest, cleanText, rateLimit, readJsonBody, tooManyRequests } from "@/lib/api-guard";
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
  if (!rateLimit(request, "reports", 20)) return tooManyRequests();
  const body = await readJsonBody(request);
  if (!body) return badRequest();

  const merchantSlug = cleanText(body.merchantSlug, 120);
  const merchant = merchantBySlug(merchantSlug);
  if (!merchant) {
    return Response.json({ ok: false, error: "Jagah nahi mili." }, { status: 400 });
  }

  const reason = typeof body.reason === "string" ? body.reason : "";
  if (!REASONS.has(reason)) {
    return Response.json({ ok: false, error: "Wajah select karein." }, { status: 400 });
  }

  const detail = cleanText(body.detail, 500);
  const offerId = cleanText(body.offerId, 120) || null;

  const record = {
    id: `report-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
    offerId,
    merchantSlug,
    merchantName: merchant.name,
    reason,
    detail,
    status: "new",
    createdAt: new Date().toISOString(),
  };
  try {
    if (!(await dbInsertReport(record))) await appendRecord("reports", record);
  } catch {
    return Response.json(
      { ok: false, error: "Report save nahi ho saki — thodi dair baad dobara koshish karein." },
      { status: 500 }
    );
  }

  return Response.json({ ok: true });
}
