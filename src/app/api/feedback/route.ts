import { appendRecord } from "@/lib/store";
import { dbInsertFeedback } from "@/lib/db";
import { badRequest, cleanText, rateLimit, readJsonBody, tooManyRequests } from "@/lib/api-guard";

/** User feedback / review — popup se aata hai, admin panel mein nazar aata hai. */

const CHIPS = new Set(["deals-achi", "website-tez", "deal-na-mili", "kuch-ghalat"]);

const PHONE_RE = /^(\+92|0)?3\d{2}-?\d{7}$/;

export async function POST(request: Request) {
  if (!rateLimit(request, "feedback", 20)) return tooManyRequests();
  const body = await readJsonBody(request);
  if (!body) return badRequest();

  const rating =
    typeof body.rating === "number" && body.rating >= 1 && body.rating <= 5
      ? Math.round(body.rating)
      : null;
  const chips = Array.isArray(body.chips)
    ? body.chips.filter((c): c is string => typeof c === "string" && CHIPS.has(c))
    : [];
  const text = cleanText(body.text, 1000);
  const name = cleanText(body.name, 80);
  const phoneRaw = cleanText(body.phone, 30).replace(/[\s()]/g, "");
  // Phone optional hai; diya jaye to sahi format ka ho, warna save nahi hota.
  const phone = phoneRaw && PHONE_RE.test(phoneRaw) ? phoneRaw : "";
  const pageRaw = cleanText(body.page, 300);
  const page = pageRaw.startsWith("/") ? pageRaw : "";

  if (rating === null && chips.length === 0 && !text) {
    return Response.json(
      { ok: false, error: "Pehle star dein ya koi option chunein." },
      { status: 400 }
    );
  }

  const record = {
    id: `feedback-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
    rating,
    chips,
    text,
    name,
    phone,
    page,
    status: "new",
    createdAt: new Date().toISOString(),
  };
  try {
    // DATABASE_URL set ho to Neon DB, warna JSON file fallback.
    if (!(await dbInsertFeedback(record))) await appendRecord("feedback", record);
  } catch {
    return Response.json(
      { ok: false, error: "Feedback save nahi ho saka — thodi dair baad dobara koshish karein." },
      { status: 500 }
    );
  }

  return Response.json({ ok: true });
}
