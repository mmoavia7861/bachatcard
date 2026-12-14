import { chromium } from "playwright-core";
const exe = process.env.HOME + "/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell";
const base = "http://localhost:3100";
const out = process.env.HOME + "/workspace/bachatcard/";
const browser = await chromium.launch({ executablePath: exe, args: ["--no-sandbox", "--enable-unsafe-swiftshader"] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
page.on("console", (m) => { if (m.type() === "error") console.log("CONSOLE ERROR:", m.text()); });
async function shot(path, file, scrollY = 0) {
  await page.goto(base + path, { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);
  if (scrollY) { await page.evaluate((y) => window.scrollTo(0, y), scrollY); await page.waitForTimeout(1200); }
  await page.screenshot({ path: out + file });
  console.log("shot", file);
}
await shot("/deals", "batch2-deals.png", 700);
await shot("/banks/easypaisa", "batch2-bank-easypaisa.png", 500);
await shot("/merchants/kababjees", "batch2-merchant-kababjees.png", 400);
await shot("/", "batch2-home.png", 0);
// link check on key pages
const seen = new Set(); let dead = 0;
for (const p of ["/", "/deals", "/banks", "/cities", "/guides"]) {
  await page.goto(base + p, { waitUntil: "networkidle" });
  const hrefs = await page.$$eval("a[href]", (as) => as.map((a) => a.getAttribute("href")));
  for (const h of hrefs) if (h && h.startsWith("/") && !seen.has(h)) seen.add(h);
}
for (const h of seen) {
  const res = await page.request.get(base + h).catch(() => null);
  if (!res || res.status() >= 400) { console.log("DEAD", h, res?.status()); dead++; }
}
console.log("links checked", seen.size, "dead", dead);
await browser.close();
