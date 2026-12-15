/**
 * Database layer — Neon PostgreSQL (server-only).
 *
 * DATABASE_URL env set ho to API routes asal database mein likhti hain.
 * Set na ho (GitHub Pages static / abhi accounts nahi bane) to getSql()
 * null deta hai aur routes purana JSON/localStorage fallback istemal
 * karti hain — live site bilkul waisi hi chalti rehti hai.
 *
 * Schema: db/schema.sql · Seed: db/seed.sql (scripts/generate-seed.mjs)
 * Setup guide: ~/workspace/bachatcard/cloudflare-neon-setup.md
 */
import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

export type Sql = NeonQueryFunction<false, false>;

let cached: Sql | null | undefined;

/** Database configured hai ya nahi (bina connection kholay). */
export function dbConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL);
}

/** Neon SQL client, ya null jab DATABASE_URL set nahi. */
export function getSql(): Sql | null {
  if (cached !== undefined) return cached;
  const url = process.env.DATABASE_URL;
  cached = url ? neon(url) : null;
  return cached;
}

/* ------------------------- record writers ------------------------- */
/* Har function true deta hai agar DB mein likh diya, false agar DB    */
/* configured nahi (caller phir JSON fallback istemal kare). DB error  */
/* par throw hota hai — caller use pakar kar saaf error deta hai,      */
/* jhoota "save ho gaya" kabhi nahi.                                  */

export async function dbInsertAlert(r: {
  id: string;
  email: string | null;
  whatsapp: string | null;
  banks: string[];
  categories: string[];
  cities: string[];
}): Promise<boolean> {
  const sql = getSql();
  if (!sql) return false;
  await sql`
    INSERT INTO alerts (id, email, whatsapp, banks, categories, cities)
    VALUES (${r.id}, ${r.email}, ${r.whatsapp},
            ${JSON.stringify(r.banks)}::jsonb,
            ${JSON.stringify(r.categories)}::jsonb,
            ${JSON.stringify(r.cities)}::jsonb)`;
  return true;
}

export async function dbDeactivateAlerts(
  email: string | null,
  whatsapp: string | null
): Promise<number | null> {
  const sql = getSql();
  if (!sql) return null;
  const rows = await sql`
    UPDATE alerts SET active = false
    WHERE active = true
      AND ((${email}::text IS NOT NULL AND email = ${email})
        OR (${whatsapp}::text IS NOT NULL
            AND replace(whatsapp, '-', '') = replace(${whatsapp}, '-', '')))
    RETURNING id`;
  return rows.length;
}

export async function dbInsertFeedback(r: {
  id: string;
  rating: number | null;
  chips: string[];
  text: string;
  name: string;
  phone: string;
  page: string;
}): Promise<boolean> {
  const sql = getSql();
  if (!sql) return false;
  await sql`
    INSERT INTO feedback (id, rating, chips, text, name, phone, page)
    VALUES (${r.id}, ${r.rating}, ${JSON.stringify(r.chips)}::jsonb,
            ${r.text}, ${r.name}, ${r.phone}, ${r.page})`;
  return true;
}

export async function dbInsertReport(r: {
  id: string;
  offerId: string | null;
  merchantSlug: string;
  merchantName: string;
  reason: string;
  detail: string;
}): Promise<boolean> {
  const sql = getSql();
  if (!sql) return false;
  // offer_id sirf tab, jab wo offer asal mein DB mein ho (FK na tootay).
  await sql`
    INSERT INTO reports (id, offer_id, merchant_slug, merchant_name, reason, detail)
    VALUES (${r.id},
            (SELECT id FROM offers WHERE id = ${r.offerId}),
            ${r.merchantSlug}, ${r.merchantName}, ${r.reason}, ${r.detail})`;
  return true;
}

export async function dbCountOrders(): Promise<number | null> {
  const sql = getSql();
  if (!sql) return null;
  const rows = await sql`SELECT count(*)::int AS c FROM orders`;
  return (rows[0] as { c: number }).c;
}

export async function dbInsertOrder(r: {
  id: string;
  merchantSlug: string;
  merchantName: string;
  items: { name: string; price: number; qty: number }[];
  subtotal: number;
  discountPercent: number;
  cap: number | null;
  discountAmount: number;
  total: number;
  cardSlug: string | null;
  cardLabel: string | null;
  customer: { name: string; phone: string; address: string };
}): Promise<boolean> {
  const sql = getSql();
  if (!sql) return false;
  const queries = [
    sql`
      INSERT INTO orders (id, merchant_slug, merchant_name, subtotal,
        discount_percent, cap, discount_amount, total, card_slug, card_label,
        customer_name, customer_phone, customer_address, payment, status)
      VALUES (${r.id}, ${r.merchantSlug}, ${r.merchantName}, ${r.subtotal},
        ${r.discountPercent}, ${r.cap}, ${r.discountAmount}, ${r.total},
        ${r.cardSlug}, ${r.cardLabel},
        ${r.customer.name}, ${r.customer.phone}, ${r.customer.address},
        'COD', 'request-received')`,
    ...r.items.map(
      (i) => sql`
        INSERT INTO order_items (order_id, name, price, qty)
        VALUES (${r.id}, ${i.name}, ${i.price}, ${i.qty})`
    ),
  ];
  await sql.transaction(queries);
  return true;
}
