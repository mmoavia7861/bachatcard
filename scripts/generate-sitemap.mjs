// Sitemap + robots ko static files mein generate karta hai (public/) taake
// GitHub Pages static export aur aam server build dono mein chalein.
// Data badlay to ye script dobara chalayein: node scripts/generate-sitemap.mjs
import { readFileSync, writeFileSync } from "node:fs";

const BASE = "https://bachatcard.pk";
const LASTMOD = "2026-12-31";
const data = readFileSync(new URL("../src/lib/data.ts", import.meta.url), "utf8");
const guidesSrc = readFileSync(new URL("../src/lib/guides.ts", import.meta.url), "utf8");
const menusSrc = readFileSync(new URL("../src/lib/menus.ts", import.meta.url), "utf8");

function slugsBetween(src, startMarker, endMarker) {
  const start = src.indexOf(startMarker);
  const end = src.indexOf(endMarker, start);
  const slice = src.slice(start, end === -1 ? undefined : end);
  return [...slice.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
}

const banks = slugsBetween(data, "export const banks", "export const cities");
const cities = slugsBetween(data, "export const cities", "export const categories");
const categories = slugsBetween(data, "export const categories", "export const merchants");
const merchants = slugsBetween(data, "export const merchants", "export const cards");
const cards = slugsBetween(data, "export const cards", "const offerTuples");
const guides = [...guidesSrc.matchAll(/^\s+slug:\s*"([^"]+)"/gm)].map((m) => m[1]);
const menusBlock = menusSrc.slice(menusSrc.indexOf("export const menus"));
const menuSlugs = [...menusBlock.matchAll(/^\s{2}"?([a-z0-9-]+)"?:\s*\[/gm)].map((m) => m[1]);

const urls = [
  ["/", "1.0", "daily"],
  ["/deals/", "0.95", "daily"],
  ["/mere-cards/", "0.9", "weekly"],
  ["/konsa-card/", "0.9", "weekly"],
  ["/bill-calculator/", "0.9", "weekly"],
  ["/alerts/", "0.7", "monthly"],
  ["/banks/", "0.9", "weekly"],
  ["/cards/", "0.9", "weekly"],
  ["/cities/", "0.9", "weekly"],
  ["/guides/", "0.8", "weekly"],
  ...banks.map((s) => [`/banks/${s}/`, "0.85", "weekly"]),
  ...cities.map((s) => [`/cities/${s}/`, "0.8", "weekly"]),
  ...merchants.map((s) => [`/merchants/${s}/`, "0.85", "weekly"]),
  ...cards.map((s) => [`/cards/${s}/`, "0.85", "weekly"]),
  ...menuSlugs.map((s) => [`/order/${s}/`, "0.8", "weekly"]),
  ...categories.map((s) => [`/categories/${s}/`, "0.8", "weekly"]),
  ...guides.map((s) => [`/guides/${s}/`, "0.75", "monthly"]),
  ["/about/", "0.5", "monthly"],
  ["/contact/", "0.5", "monthly"],
  ["/privacy/", "0.3", "yearly"],
  ["/terms/", "0.3", "yearly"],
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    ([path, priority, freq]) =>
      `  <url><loc>${BASE}${path}</loc><lastmod>${LASTMOD}</lastmod><changefreq>${freq}</changefreq><priority>${priority}</priority></url>`
  )
  .join("\n")}
</urlset>
`;

writeFileSync(new URL("../public/sitemap.xml", import.meta.url), xml);
writeFileSync(
  new URL("../public/robots.txt", import.meta.url),
  `User-agent: *\nAllow: /\n\nSitemap: ${BASE}/sitemap.xml\n`
);
console.log(
  `sitemap.xml: ${urls.length} URLs (banks ${banks.length}, cities ${cities.length}, categories ${categories.length}, merchants ${merchants.length}, cards ${cards.length}, menus ${menuSlugs.length}, guides ${guides.length})`
);
