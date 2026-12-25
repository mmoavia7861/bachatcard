import { isAdminRequest } from "@/lib/admin-auth";
import { getSql } from "@/lib/db";
import { categories, cities } from "@/lib/data";
import { badRequest, cleanText, rateLimit, readJsonBody, tooManyRequests } from "@/lib/api-guard";

/**
 * Admin publish — draft (banks/cards/merchants/offers) database mein
 * upsert karta hai. Sirf valid admin session ke saath, sirf tab jab
 * DATABASE_URL configured ho. Warna panel ka draft/export flow chalta hai.
 *
 * Poora payload pehle validate hota hai; aik bhi ghalat row ho to
 * kuch bhi save nahi hota (transaction).
 */

const SLUG_RE = /^[a-z0-9][a-z0-9-]{0,119}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const MAX_BODY = 2 * 1024 * 1024; // 2258 offers ka JSON ~400 KB

type Row = Record<string, unknown>;
const isRow = (v: unknown): v is Row =>
  typeof v === "object" && v !== null && !Array.isArray(v);
const slug = (v: unknown) => {
  const s = cleanText(v, 120);
  return SLUG_RE.test(s) ? s : null;
};

export async function POST(request: Request) {
  if (!isAdminRequest(request)) {
    return Response.json({ ok: false, error: "Not logged in." }, { status: 401 });
  }
  if (!rateLimit(request, "admin-publish", 30)) return tooManyRequests();
  const sql = getSql();
  if (!sql) {
    return Response.json(
      { ok: false, error: "Database is not configured." },
      { status: 503 }
    );
  }
  const body = await readJsonBody(request, MAX_BODY);
  if (!body) return badRequest();

  const banksIn = Array.isArray(body.banks) ? body.banks : null;
  const cardsIn = Array.isArray(body.cards) ? body.cards : null;
  const merchantsIn = Array.isArray(body.merchants) ? body.merchants : null;
  const offersIn = Array.isArray(body.offers) ? body.offers : null;
  if (
    !banksIn || banksIn.length > 500 ||
    !cardsIn || cardsIn.length > 2000 ||
    !merchantsIn || merchantsIn.length > 10000 ||
    !offersIn || offersIn.length > 20000
  ) {
    return badRequest("Publish payload is missing or too large.");
  }

  const categorySlugs = new Set(categories.map((c) => c.slug));
  const citySlugs = new Set(cities.map((c) => c.slug));
  const bankSlugs = new Set<string>();
  const cardSlugs = new Set<string>();
  const merchantSlugs = new Set<string>();

  const banks = [];
  for (const r of banksIn) {
    if (!isRow(r)) return badRequest("Invalid bank row.");
    const s = slug(r.slug);
    const name = cleanText(r.name, 120);
    const type = cleanText(r.type, 20);
    if (!s || !name || !["Conventional", "Islamic", "Wallet"].includes(type))
      return badRequest("Invalid bank row.");
    bankSlugs.add(s);
    banks.push({ slug: s, name, short: cleanText(r.short, 60) || name, type, blurb: cleanText(r.blurb, 1000) });
  }

  const cards = [];
  for (const r of cardsIn) {
    if (!isRow(r)) return badRequest("Invalid card row.");
    const s = slug(r.slug);
    const bankSlug = slug(r.bankSlug);
    const name = cleanText(r.name, 200);
    const type = cleanText(r.type, 20);
    if (!s || !bankSlug || !bankSlugs.has(bankSlug) || !name || !["Debit", "Credit"].includes(type))
      return badRequest("Invalid card row.");
    cardSlugs.add(s);
    cards.push({ slug: s, bankSlug, name, type });
  }

  const merchants = [];
  for (const r of merchantsIn) {
    if (!isRow(r)) return badRequest("Invalid merchant row.");
    const s = slug(r.slug);
    const name = cleanText(r.name, 200);
    const categorySlug = slug(r.categorySlug);
    if (!s || !name || !categorySlug || !categorySlugs.has(categorySlug))
      return badRequest("Invalid merchant row.");
    const cityList = Array.isArray(r.cities)
      ? r.cities.filter((c): c is string => typeof c === "string" && (c === "*" || citySlugs.has(c)))
      : [];
    merchantSlugs.add(s);
    merchants.push({
      slug: s, name, categorySlug, blurb: cleanText(r.blurb, 1000),
      nationwide: cityList.includes("*"),
      cities: cityList.filter((c) => c !== "*"),
    });
  }

  const offers = [];
  for (const r of offersIn) {
    if (!isRow(r)) return badRequest("Invalid offer row.");
    const id = cleanText(r.id, 120);
    const merchantSlug = slug(r.merchantSlug);
    const bankSlug = slug(r.bankSlug);
    const cardSlug = slug(r.cardSlug);
    const discount = r.discount;
    const cap = r.cap === null || r.cap === undefined ? null : r.cap;
    const expiry = r.expiry === null || r.expiry === undefined ? null : cleanText(r.expiry, 10);
    const lastChecked = cleanText(r.lastChecked, 10);
    if (
      !id || !merchantSlug || !merchantSlugs.has(merchantSlug) ||
      !bankSlug || !bankSlugs.has(bankSlug) ||
      !cardSlug || !cardSlugs.has(cardSlug) ||
      typeof discount !== "number" || !Number.isInteger(discount) ||
      discount < 1 || discount > 90 ||
      (cap !== null && (typeof cap !== "number" || !Number.isInteger(cap) || cap <= 0 || cap > 1000000)) ||
      (expiry !== null && !DATE_RE.test(expiry)) ||
      !DATE_RE.test(lastChecked)
    ) {
      return badRequest("Invalid offer row.");
    }
    offers.push({
      id, merchantSlug, bankSlug, cardSlug, discount, cap,
      days: cleanText(r.days, 120) || "Bank se confirm karein",
      expiry, lastChecked, note: cleanText(r.note, 2000),
    });
  }

  const queries = [
    ...banks.map((b) => sql`
      INSERT INTO banks (slug, name, short, type, blurb)
      VALUES (${b.slug}, ${b.name}, ${b.short}, ${b.type}, ${b.blurb})
      ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short = EXCLUDED.short,
        type = EXCLUDED.type, blurb = EXCLUDED.blurb, updated_at = now()`),
    ...cards.map((c) => sql`
      INSERT INTO cards (slug, bank_slug, name, type)
      VALUES (${c.slug}, ${c.bankSlug}, ${c.name}, ${c.type})
      ON CONFLICT (slug) DO UPDATE SET bank_slug = EXCLUDED.bank_slug,
        name = EXCLUDED.name, type = EXCLUDED.type, updated_at = now()`),
    ...merchants.map((m) => sql`
      INSERT INTO merchants (slug, name, category_slug, blurb, is_nationwide)
      VALUES (${m.slug}, ${m.name}, ${m.categorySlug}, ${m.blurb}, ${m.nationwide})
      ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name,
        category_slug = EXCLUDED.category_slug, blurb = EXCLUDED.blurb,
        is_nationwide = EXCLUDED.is_nationwide, updated_at = now()`),
    // merchant_cities fresh likhein (hataye gaye sheher reh na jayein)
    sql`DELETE FROM merchant_cities`,
    ...merchants.flatMap((m) =>
      m.cities.map((c) => sql`
        INSERT INTO merchant_cities (merchant_slug, city_slug)
        VALUES (${m.slug}, ${c}) ON CONFLICT DO NOTHING`)
    ),
    ...offers.map((o) => sql`
      INSERT INTO offers (id, merchant_slug, bank_slug, card_slug, discount, cap,
        days, expiry, last_checked, note)
      VALUES (${o.id}, ${o.merchantSlug}, ${o.bankSlug}, ${o.cardSlug}, ${o.discount},
        ${o.cap}, ${o.days}, ${o.expiry}, ${o.lastChecked}, ${o.note})
      ON CONFLICT (id) DO UPDATE SET merchant_slug = EXCLUDED.merchant_slug,
        bank_slug = EXCLUDED.bank_slug, card_slug = EXCLUDED.card_slug,
        discount = EXCLUDED.discount, cap = EXCLUDED.cap, days = EXCLUDED.days,
        expiry = EXCLUDED.expiry, last_checked = EXCLUDED.last_checked,
        note = EXCLUDED.note, updated_at = now()`),
  ];

  try {
    await sql.transaction(queries);
  } catch {
    return Response.json(
      { ok: false, error: "Publish failed — nothing was saved. Try again." },
      { status: 500 }
    );
  }

  return Response.json({
    ok: true,
    published: {
      banks: banks.length, cards: cards.length,
      merchants: merchants.length, offers: offers.length,
    },
  });
}
