import { appendRecord } from "@/lib/store";

/** User feedback / review — popup se aata hai, admin panel mein nazar aata hai. */

const CHIPS = new Set(["deals-achi", "website-tez", "deal-na-mili", "kuch-ghalat"]);

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ ok: false, error: "Ghalat request." }, { status: 400 });
  }

  const rating =
    typeof body.rating === "number" && body.rating >= 1 && body.rating <= 5
      ? Math.round(body.rating)
      : null;
  const chips = Array.isArray(body.chips)
    ? body.chips.filter((c): c is string => typeof c === "string" && CHIPS.has(c))
    : [];
  const text = typeof body.text === "string" ? body.text.trim().slice(0, 1000) : "";
  const name = typeof body.name === "string" ? body.name.trim().slice(0, 80) : "";
  const phone = typeof body.phone === "string" ? body.phone.trim().slice(0, 30) : "";
  const page = typeof body.page === "string" ? body.page.slice(0, 300) : "";

  if (rating === null && chips.length === 0 && !text) {
    return Response.json(
      { ok: false, error: "Pehle star dein ya koi option chunein." },
      { status: 400 }
    );
  }

  await appendRecord("feedback", {
    id: `feedback-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
    rating,
    chips,
    text,
    name,
    phone,
    page,
    status: "new",
    createdAt: new Date().toISOString(),
  });

  return Response.json({ ok: true });
}
