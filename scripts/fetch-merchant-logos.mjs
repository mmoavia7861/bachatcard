#!/usr/bin/env node
/* Merchant logos official websites se download karke public/logos/ mein
   rakhta hai (build time par chalta hai — GitHub Pages CI aur local dono).
   Wajah: site ki CSP img-src 'self' hai, remote logo browser block kar
   deta tha aur broken icon dikhta tha. Self-hosted logo hamesha load hota
   hai, kisi bahar ki service par depend nahi.
   Har merchant: pehle official homepage ke declared icons
   (apple-touch-icon / rel=icon), phir /apple-touch-icon.png,
   /favicon.png, /favicon.ico. Jo asal image mile wahi save hoti hai;
   na mile to merchant manifest se bahar rehta hai aur site par
   monogram avatar dikhta hai — toota logo kabhi nahi.
   Fail-soft: aik merchant fail ho to build nahi rukti. */

import { mkdir, writeFile, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const logosDir = path.join(root, "public", "logos");
const manifestPath = path.join(root, "src", "lib", "merchant-logo-files.ts");
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36";

/* merchant-logos.ts se slug -> domain parho (single source of truth). */
const src = await readFile(path.join(root, "src", "lib", "merchant-logos.ts"), "utf8");
const entries = [...src.matchAll(/"([a-z0-9-]+)":\s*\{\s*domain:\s*"([^"]+)"/g)].map(
  (m) => ({ slug: m[1], domain: m[2] }),
);
if (entries.length === 0) {
  console.error("merchant-logos.ts se koi entry nahi mili — manifest nahi badla.");
  process.exit(0);
}

async function get(url, ms = 9000) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), ms);
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      redirect: "follow",
      headers: { "user-agent": UA, accept: "image/*,text/html;q=0.8" },
    });
    if (!res.ok) return null;
    return { buf: Buffer.from(await res.arrayBuffer()), type: res.headers.get("content-type") || "", url: res.url };
  } catch {
    return null;
  } finally {
    clearTimeout(t);
  }
}

/* Asal image hai ya nahi — magic bytes se, extension bhi wahin se. */
function imageExt(buf, type) {
  if (buf.length < 100 || buf.length > 1_500_000) return null;
  if (buf[0] === 0x89 && buf[1] === 0x50) return "png";
  if (buf[0] === 0xff && buf[1] === 0xd8) return "jpg";
  if (buf.toString("ascii", 0, 4) === "GIF8") return "gif";
  if (buf.toString("ascii", 0, 4) === "RIFF" && buf.toString("ascii", 8, 12) === "WEBP") return "webp";
  if (buf[0] === 0 && buf[1] === 0 && (buf[2] === 1 || buf[2] === 2) && buf[3] === 0) return "ico";
  const head = buf.toString("utf8", 0, 512).trimStart();
  if ((head.startsWith("<svg") || (head.startsWith("<?xml") && head.includes("<svg"))) && !/<script/i.test(buf.toString("utf8"))) return "svg";
  if (type.includes("image/png")) return "png";
  return null;
}

function iconCandidates(html, baseUrl) {
  const out = [];
  for (const tag of html.match(/<link\b[^>]*>/gi) || []) {
    const rel = (tag.match(/rel=["']([^"']+)["']/i) || [])[1] || "";
    if (!/icon/i.test(rel)) continue;
    const href = (tag.match(/href=["']([^"']+)["']/i) || [])[1];
    if (!href || href.startsWith("data:")) continue;
    const sizes = (tag.match(/sizes=["'](\d+)x\d+["']/i) || [])[1];
    let score = /apple-touch/i.test(rel) ? 300 : 100;
    if (sizes) score += Math.min(Number(sizes), 256);
    if (/\.svg(\?|$)/i.test(href)) score += 40;
    if (/\.ico(\?|$)/i.test(href)) score -= 50;
    try {
      out.push({ url: new URL(href, baseUrl).href, score });
    } catch { /* ignore */ }
  }
  return out.sort((a, b) => b.score - a.score).map((c) => c.url);
}

async function fetchLogo({ slug, domain }) {
  const bases = [`https://${domain}/`, `https://www.${domain}/`];
  const tried = new Set();
  const tryUrl = async (url) => {
    if (tried.has(url)) return null;
    tried.add(url);
    const r = await get(url);
    if (!r) return null;
    const ext = imageExt(r.buf, r.type);
    return ext ? { buf: r.buf, ext, from: url } : null;
  };
  for (const base of bases) {
    const page = await get(base);
    if (page && page.type.includes("text/html")) {
      for (const cand of iconCandidates(page.buf.toString("utf8"), page.url).slice(0, 6)) {
        const hit = await tryUrl(cand);
        if (hit) return hit;
      }
    }
    for (const p of ["apple-touch-icon.png", "favicon.png", "favicon.svg", "favicon.ico"]) {
      const hit = await tryUrl(new URL(p, base).href);
      if (hit) return hit;
    }
    if (page) break; // homepage mila lekin icon nahi — www dobara try karne ka faida nahi
  }
  return null;
}

/* Raster logo ko 96px tak chota karo (sharp Next ke saath aata hai;
   na mile to asal file, lekin bohat bari ho to chor do). */
let sharp = null;
try {
  sharp = (await import("sharp")).default;
} catch { /* sharp nahi — asal size chalega */ }
async function shrink(hit) {
  if (!sharp || !["png", "jpg", "webp", "gif"].includes(hit.ext)) return hit;
  try {
    const buf = await sharp(hit.buf)
      .resize(96, 96, { fit: "inside", withoutEnlargement: true })
      .png()
      .toBuffer();
    return buf.length < hit.buf.length ? { ...hit, buf, ext: "png" } : hit;
  } catch {
    return hit;
  }
}

await mkdir(logosDir, { recursive: true });
const found = new Map(); // slug -> {entry, hit}
const queue = [...entries];
async function worker() {
  while (queue.length) {
    const e = queue.shift();
    /* Local cache: pehle se download shuda logo dobara mat lao
       (CI fresh checkout par sab download hote hain). */
    let hit = null;
    for (const ext of ["png", "webp", "jpg", "ico", "gif", "svg"]) {
      const p = path.join(logosDir, `${e.slug}.${ext}`);
      if (existsSync(p)) {
        hit = { buf: await readFile(p), ext, from: "local cache" };
        break;
      }
    }
    if (!hit) hit = await fetchLogo(e).catch(() => null);
    if (hit) found.set(e.slug, { entry: e, hit: await shrink(hit) });
  }
}
await Promise.all(Array.from({ length: 8 }, worker));

/* Ordering platforms ka default icon kai merchants par aik jaisa hota hai —
   jo image mukhtalif domains par bilkul identical ho wo brand logo nahi,
   usay reject karo (monogram behtar hai). Aik hi domain ke do slugs
   (masalan eggspectation) theek hain. */
import { createHash } from "node:crypto";
const byHash = new Map();
for (const { entry, hit } of found.values()) {
  const h = createHash("md5").update(hit.buf).digest("hex");
  if (!byHash.has(h)) byHash.set(h, []);
  byHash.get(h).push(entry);
}
const manifest = {};
for (const e of entries) {
  const f = found.get(e.slug);
  if (!f) {
    console.log(`logo NAHI ${e.slug} (${e.domain}) — monogram rahega`);
    continue;
  }
  const h = createHash("md5").update(f.hit.buf).digest("hex");
  const domains = new Set(byHash.get(h).map((x) => x.domain));
  if (domains.size > 1) {
    console.log(`logo REJECT ${e.slug} — platform default icon (identical: ${[...domains].join(", ")})`);
    continue;
  }
  if (f.hit.buf.length > 400_000) {
    console.log(`logo REJECT ${e.slug} — bohat bara (${f.hit.buf.length} bytes)`);
    continue;
  }
  const file = `${e.slug}.${f.hit.ext}`;
  await writeFile(path.join(logosDir, file), f.hit.buf);
  manifest[e.slug] = `/logos/${file}`;
  console.log(`logo OK  ${e.slug} <- ${f.hit.from} (${f.hit.buf.length} bytes)`);
}

const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
const body = `/* AUTO-GENERATED — scripts/fetch-merchant-logos.mjs build time par banata hai.
   Har entry: merchant slug -> self-hosted logo path (public/logos/).
   Logo official website se download hota hai; jis merchant ka logo
   asal mein na mile wo yahan nahi hota aur monogram avatar dikhta hai.
   Haath se edit mat karo — merchant-logos.ts mein domain add karo. */

export const merchantLogoFiles: Record<string, string> = ${JSON.stringify(sorted, null, 2)};
`;
await writeFile(manifestPath, body);
console.log(`Logos: ${Object.keys(sorted).length}/${entries.length} self-hosted, baaki monogram.`);
