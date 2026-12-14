import { chromium } from "playwright-core";

const exe =
  process.env.HOME +
  "/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell";
const base = "http://localhost:3100";
const out = process.env.HOME + "/workspace/bachatcard/";

const browser = await chromium.launch({
  executablePath: exe,
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});

async function shot(page, path, file, scrollY = 0) {
  await page.goto(base + path, { waitUntil: "networkidle" });
  await page.waitForTimeout(1600);
  if (scrollY) {
    await page.evaluate((y) => window.scrollTo(0, y), scrollY);
    await page.waitForTimeout(1400);
  }
  await page.screenshot({ path: out + file });
  console.log("shot", file);
}

const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
page.on("console", (m) => {
  if (m.type() === "error") console.log("CONSOLE ERROR:", m.text());
});
await shot(page, "/deals", "phase2-deals.png");
await shot(page, "/banks/hbl", "phase2-bank-hbl.png");
await shot(page, "/merchants/kababjees", "phase2-merchant-kababjees.png");
await shot(page, "/cities/lahore", "phase2-city-lahore.png");
await shot(page, "/guides/best-discount-apps-pakistan", "phase2-guide.png");
await shot(page, "/", "phase2-home-check.png");

// internal link check: collect hrefs from key pages, verify each resolves
const seen = new Set();
for (const p of ["/", "/deals", "/banks", "/cities", "/guides", "/contact", "/merchants/kababjees"]) {
  await page.goto(base + p, { waitUntil: "networkidle" });
  const hrefs = await page.$$eval("a[href]", (as) =>
    as.map((a) => a.getAttribute("href")).filter(Boolean)
  );
  hrefs.forEach((h) => seen.add(h));
}
let bad = 0;
for (const h of [...seen].sort()) {
  if (h.startsWith("mailto:") || h.startsWith("http")) continue;
  const url = base + h.split("#")[0];
  const res = await page.request.get(url);
  if (res.status() >= 400) {
    console.log("BAD LINK", h, res.status());
    bad++;
  }
}
console.log("links checked:", seen.size, "bad:", bad);

// sitemap / robots / llms
for (const p of ["/sitemap.xml", "/robots.txt", "/llms.txt"]) {
  const res = await page.request.get(base + p);
  const body = await res.text();
  console.log(p, res.status(), body.length, "bytes");
}
await page.close();

const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
await shot(mobile, "/deals", "phase2-deals-mobile.png");
const overflow = await mobile.evaluate(
  () => document.documentElement.scrollWidth - document.documentElement.clientWidth
);
console.log("mobile /deals horizontal overflow px:", overflow);
await mobile.close();

await browser.close();
console.log("done");
