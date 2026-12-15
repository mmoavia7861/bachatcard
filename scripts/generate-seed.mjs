#!/usr/bin/env node
/**
 * generate-seed.mjs — src/lib/data.ts (+ guides.ts) se db/seed.sql banata hai.
 *
 * Istemal:  node scripts/generate-seed.mjs
 * Phir Neon par:  psql "$DATABASE_URL" -f db/schema.sql
 *                 psql "$DATABASE_URL" -f db/seed.sql
 *
 * Seed idempotent hai (ON CONFLICT DO UPDATE) — dobara chalane se
 * duplicate nahi banta, sirf values refresh hoti hain.
 * Counts SITE_STATS se match na hon to script fail ho jata hai,
 * taake ghalat numbers kabhi database mein na jayein.
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import ts from "typescript";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");

/** TypeScript file ko transpile kar ke module ki tarah load karein. */
async function loadTs(relPath) {
  const source = readFileSync(path.join(root, relPath), "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  });
  const tmp = path.join(root, "db", `.tmp-${path.basename(relPath, ".ts")}.mjs`);
  mkdirSync(path.dirname(tmp), { recursive: true });
  writeFileSync(tmp, outputText);
  try {
    return await import(pathToFileURL(tmp).href + `?t=${Date.now()}`);
  } finally {
    // tmp file seed ke saath commit nahi hoti
    const { unlinkSync } = await import("node:fs");
    try { unlinkSync(tmp); } catch { /* ignore */ }
  }
}

const data = await loadTs("src/lib/data.ts");
const { guides } = await loadTs("src/lib/guides.ts");
const { banks, cards, categories, cities, merchants, offers, SITE_STATS } = data;

// --- Honest totals ki jaanch (fail = seed nahi bane gi) ---
const checks = [
  ["banks/wallets", banks.length, SITE_STATS.banks],
  ["merchants (jaghein)", merchants.length, Number(SITE_STATS.places)],
  ["offers (deals)", offers.length, SITE_STATS.offers],
];
for (const [label, actual, expected] of checks) {
  if (actual !== expected) {
    console.error(`✗ ${label}: data mein ${actual}, SITE_STATS mein ${expected} — pehle numbers theek karein.`);
    process.exit(1);
  }
}
// Cards/cities/categories ke SITE_STATS mein number nahi; sirf report karein.
console.log(
  `Counts: banks=${banks.length} cards=${cards.length} merchants=${merchants.length} ` +
  `offers=${offers.length} cities=${cities.length} categories=${categories.length} guides=${guides.length}`
);

// --- SQL helpers ---
const q = (v) =>
  v === null || v === undefined ? "NULL" : `'${String(v).replace(/'/g, "''")}'`;
const n = (v) => (v === null || v === undefined ? "NULL" : String(Number(v)));
const b = (v) => (v ? "true" : "false");
const j = (v) => `${q(JSON.stringify(v))}::jsonb`;

function insert(table, columns, rows, conflict, updates) {
  if (!rows.length) return `-- ${table}: koi row nahi\n`;
  const values = rows.map((r) => `  (${r.join(", ")})`).join(",\n");
  const set = updates.map((c) => `${c} = EXCLUDED.${c}`).join(", ");
  return (
    `INSERT INTO ${table} (${columns.join(", ")}) VALUES\n${values}\n` +
    `ON CONFLICT (${conflict}) DO UPDATE SET ${set};\n`
  );
}

const parts = [];
parts.push(
  `-- BachatCard.pk seed — scripts/generate-seed.mjs se bana, haath se edit na karein.\n` +
  `-- Source: src/lib/data.ts + src/lib/guides.ts (last checked ${SITE_STATS.updated})\n` +
  `-- banks=${banks.length} cards=${cards.length} merchants=${merchants.length} offers=${offers.length} ` +
  `cities=${cities.length} categories=${categories.length} guides=${guides.length}\n\nBEGIN;\n`
);

parts.push(insert("banks", ["slug", "name", "short", "type", "blurb"],
  banks.map((x) => [q(x.slug), q(x.name), q(x.short), q(x.type), q(x.blurb)]),
  "slug", ["name", "short", "type", "blurb"]));

parts.push(insert("categories", ["slug", "name", "urdu", "blurb", "tone"],
  categories.map((x) => [q(x.slug), q(x.name), q(x.urdu), q(x.blurb), q(x.tone)]),
  "slug", ["name", "urdu", "blurb", "tone"]));

parts.push(insert("cities", ["slug", "name", "province"],
  cities.map((x) => [q(x.slug), q(x.name), q(x.province)]),
  "slug", ["name", "province"]));

parts.push(insert("cards", ["slug", "bank_slug", "name", "type"],
  cards.map((x) => [q(x.slug), q(x.bankSlug), q(x.name), q(x.type)]),
  "slug", ["bank_slug", "name", "type"]));

parts.push(insert("merchants", ["slug", "name", "category_slug", "blurb", "is_nationwide"],
  merchants.map((x) => [q(x.slug), q(x.name), q(x.categorySlug), q(x.blurb), b(x.cities.includes("*"))]),
  "slug", ["name", "category_slug", "blurb", "is_nationwide"]));

// merchant_cities: sirf asal city slugs ("*" nationwide flag mein gaya)
const citySlugs = new Set(cities.map((c) => c.slug));
const mcRows = [];
for (const m of merchants) {
  for (const c of m.cities) {
    if (c === "*") continue;
    if (!citySlugs.has(c)) {
      console.error(`✗ Merchant ${m.slug} ka city slug "${c}" cities list mein nahi hai.`);
      process.exit(1);
    }
    mcRows.push([q(m.slug), q(c)]);
  }
}
parts.push(
  `-- merchant_cities pehle saaf, phir fresh (hataye gaye sheher reh na jayein)\nDELETE FROM merchant_cities;\n` +
  insert("merchant_cities", ["merchant_slug", "city_slug"], mcRows,
    "merchant_slug, city_slug", ["city_slug"])
);

parts.push(insert("offers",
  ["id", "merchant_slug", "bank_slug", "card_slug", "discount", "cap", "days", "expiry", "last_checked", "source_url", "note"],
  offers.map((x) => [
    q(x.id), q(x.merchantSlug), q(x.bankSlug), q(x.cardSlug), n(x.discount), n(x.cap),
    q(x.days), q(x.expiry), q(x.lastChecked), "NULL", q(x.note),
  ]),
  "id", ["merchant_slug", "bank_slug", "card_slug", "discount", "cap", "days", "expiry", "last_checked", "note"]));

parts.push(insert("guides",
  ["slug", "title", "kicker", "description", "intro", "reading_time", "sections", "faqs", "updated_label"],
  guides.map((x) => [
    q(x.slug), q(x.title), q(x.kicker), q(x.description), q(x.intro),
    q(x.readingTime), j(x.sections), j(x.faqs), q(x.updated),
  ]),
  "slug", ["title", "kicker", "description", "intro", "reading_time", "sections", "faqs", "updated_label"]));

parts.push("COMMIT;\n");

const out = path.join(root, "db", "seed.sql");
writeFileSync(out, parts.join("\n"));
console.log(`✓ db/seed.sql likh di (${(parts.join("\n").length / 1024).toFixed(0)} KB)`);
