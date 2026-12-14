import { appendRecord, updateRecords } from "@/lib/store";
import { banks, categories, cities } from "@/lib/data";

/**
 * Deal alerts subscription.
 * Abhi sirf subscription save hoti hai — messages bhejna live nahi hai,
 * website par ye baat saaf likhi hai.
 */

type AlertRecord = {
  id: string;
  email: string | null;
  whatsapp: string | null;
  banks: string[];
  categories: string[];
  cities: string[];
  createdAt: string;
  active: boolean;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Pakistani mobile: 03xx-xxxxxxx (spaces/dashes/+92 qabool)
const PHONE_RE = /^(\+92|0)?3\d{2}-?\d{7}$/;

function cleanSlugs(value: unknown, allowed: Set<string>): string[] {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter((v): v is string => typeof v === "string" && allowed.has(v)))];
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ ok: false, error: "Ghalat request." }, { status: 400 });
  }

  const email =
    typeof body.email === "string" && body.email.trim()
      ? body.email.trim().toLowerCase()
      : null;
  const whatsappRaw =
    typeof body.whatsapp === "string" && body.whatsapp.trim()
      ? body.whatsapp.trim().replace(/[\s()]/g, "")
      : null;

  if (!email && !whatsappRaw) {
    return Response.json(
      { ok: false, error: "Email ya WhatsApp number — kam az kam aik dein." },
      { status: 400 }
    );
  }
  if (email && !EMAIL_RE.test(email)) {
    return Response.json({ ok: false, error: "Email sahi likhein." }, { status: 400 });
  }
  if (whatsappRaw && !PHONE_RE.test(whatsappRaw)) {
    return Response.json(
      { ok: false, error: "WhatsApp number sahi likhein, masalan 0300-1234567." },
      { status: 400 }
    );
  }
  const whatsapp = whatsappRaw
    ? whatsappRaw.startsWith("+92")
      ? "0" + whatsappRaw.slice(3)
      : whatsappRaw.startsWith("3")
        ? "0" + whatsappRaw
        : whatsappRaw
    : null;

  const record: AlertRecord = {
    id: `alert-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
    email,
    whatsapp,
    banks: cleanSlugs(body.banks, new Set(banks.map((b) => b.slug))),
    categories: cleanSlugs(body.categories, new Set(categories.map((c) => c.slug))),
    cities: cleanSlugs(body.cities, new Set(cities.map((c) => c.slug))),
    createdAt: new Date().toISOString(),
    active: true,
  };

  await appendRecord("alerts", record as unknown as Record<string, unknown>);
  return Response.json({ ok: true });
}

/** Unsubscribe: email ya WhatsApp number se subscription band karein. */
export async function DELETE(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ ok: false, error: "Ghalat request." }, { status: 400 });
  }
  const email =
    typeof body.email === "string" && body.email.trim()
      ? body.email.trim().toLowerCase()
      : null;
  const whatsapp =
    typeof body.whatsapp === "string" && body.whatsapp.trim()
      ? body.whatsapp.trim().replace(/[\s()]/g, "")
      : null;
  if (!email && !whatsapp) {
    return Response.json(
      { ok: false, error: "Email ya WhatsApp number dein." },
      { status: 400 }
    );
  }

  const removed = await updateRecords<AlertRecord>(
    "alerts",
    (rows) => {
      let count = 0;
      const next = rows.map((r) => {
        const match =
          (email && r.email === email) ||
          (whatsapp && r.whatsapp && r.whatsapp.replace("-", "") === whatsapp.replace("-", ""));
        if (match && r.active) {
          count += 1;
          return { ...r, active: false };
        }
        return r;
      });
      return { rows: next, result: count };
    }
  );

  return Response.json({ ok: true, removed });
}
