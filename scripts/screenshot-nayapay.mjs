import { chromium } from "playwright-core";
const exe = process.env.HOME + "/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell";
const base = "http://localhost:3100";
const out = process.env.HOME + "/workspace/bachatcard/";
const browser = await chromium.launch({ executablePath: exe, args: ["--no-sandbox", "--enable-unsafe-swiftshader"] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
page.on("console", (m) => { if (m.type() === "error") console.log("CONSOLE ERROR:", m.text()); });
await page.goto(base + "/banks/nayapay", { waitUntil: "networkidle" });
await page.waitForTimeout(1500);
await page.screenshot({ path: out + "nayapay-page.png" });
await page.evaluate(() => window.scrollTo(0, 900));
await page.waitForTimeout(1200);
await page.screenshot({ path: out + "nayapay-page-deals.png" });
const seen = new Set(); let dead = 0;
for (const p of ["/", "/deals", "/banks", "/banks/nayapay", "/merchants/kalorist", "/merchants/padel-x"]) {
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
