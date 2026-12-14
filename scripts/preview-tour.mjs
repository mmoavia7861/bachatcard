// Static export (out/) ka preview: screenshots + site tour video + feature tests.
// Pehle: npm run build:static, phir static server out/ par (port 3101).
import { chromium } from "playwright-core";

const exe =
  process.env.HOME +
  "/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell";
const base = "http://localhost:3101";
const out = process.env.HOME + "/workspace/bachatcard/";

const browser = await chromium.launch({
  executablePath: exe,
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
const ctx = await browser.newContext({
  viewport: { width: 1280, height: 720 },
  recordVideo: { dir: "/tmp/tour-video", size: { width: 1280, height: 720 } },
});
const page = await ctx.newPage();
const errors = [];
page.on("console", (m) => {
  if (m.type() === "error") errors.push(m.text());
});
const wait = (ms) => page.waitForTimeout(ms);
async function smoothScroll(px, ms = 1600) {
  await page.evaluate(
    ([y, d]) =>
      new Promise((res) => {
        const start = window.scrollY;
        const t0 = performance.now();
        const step = (t) => {
          const k = Math.min(1, (t - t0) / d);
          window.scrollTo(0, start + y * (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2));
          if (k < 1) requestAnimationFrame(step);
          else res();
        };
        requestAnimationFrame(step);
      }),
    [px, ms]
  );
}

// Homepage tour
await page.goto(base + "/", { waitUntil: "networkidle" });
await wait(2500);
await page.screenshot({ path: out + "preview-home.png" });
await smoothScroll(1400, 2600);
await wait(800);
await page.screenshot({ path: out + "preview-home-scroll.png" });
await smoothScroll(2200, 2600);
await wait(600);
await page.evaluate(() => document.querySelector("#deals")?.scrollIntoView({ behavior: "smooth" }));
await wait(1800);

// Deals
await page.goto(base + "/deals/", { waitUntil: "networkidle" });
await wait(1500);
await page.screenshot({ path: out + "preview-deals.png" });
await smoothScroll(900, 1600);

// Merchant
await page.goto(base + "/merchants/kababjees/", { waitUntil: "networkidle" });
await wait(1200);
await page.screenshot({ path: out + "preview-merchant.png" });
await smoothScroll(800, 1400);

// Mere Cards: card select test
await page.goto(base + "/mere-cards/", { waitUntil: "networkidle" });
await wait(1200);
const checkbox = page.locator('input[type="checkbox"]').first();
await checkbox.check().catch(() => {});
await wait(1200);
const mereText = await page.locator("body").innerText();
console.log("MERE-CARDS personalized:", /Aap ke cards ki deals|deals listed|selected/i.test(mereText));
await page.screenshot({ path: out + "preview-mere-cards.png" });

// Konsa card quiz: pehle options click kar ke result
await page.goto(base + "/konsa-card/", { waitUntil: "networkidle" });
await wait(1200);
await page.screenshot({ path: out + "preview-konsa-card.png" });
for (let i = 0; i < 6; i++) {
  const btn = page.locator("main button").filter({ hasNotText: /Mere Cards|Deals|Banks|Cities|Guides/ }).first();
  if ((await btn.count()) === 0) break;
  await btn.click().catch(() => {});
  await wait(700);
  const t = await page.locator("body").innerText();
  if (/top|ranking|best card|sab se zyada/i.test(t) && i > 2) break;
}
await wait(800);
const quizText = await page.locator("body").innerText();
console.log("KONSA-CARD result-ish:", /deals|off/i.test(quizText));
await page.screenshot({ path: out + "preview-konsa-result.png" });

// Order: menu -> cart -> checkout demo fallback
await page.goto(base + "/order/kababjees/", { waitUntil: "networkidle" });
await wait(1200);
await page.screenshot({ path: out + "preview-order.png" });
const addBtns = page.locator("button").filter({ hasText: /Add|Shamil|\+/ });
if ((await addBtns.count()) > 0) {
  await addBtns.first().click().catch(() => {});
  await wait(800);
}
const bodyText = await page.locator("body").innerText();
console.log("ORDER page has total/discount:", /total|bachat|discount/i.test(bodyText));
await smoothScroll(700, 1200);
await wait(600);

console.log("CONSOLE ERRORS:", errors.slice(0, 5));
await ctx.close();
await browser.close();
console.log("tour video dir: /tmp/tour-video");
