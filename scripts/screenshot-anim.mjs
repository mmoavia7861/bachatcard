import { chromium } from "playwright-core";

const exe =
  process.env.HOME +
  "/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell";
const base = "http://localhost:3100/";
const out = process.env.HOME + "/workspace/bachatcard/";

const browser = await chromium.launch({
  executablePath: exe,
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});

async function scrollTo(page, y) {
  await page.evaluate((yy) => window.scrollTo(0, yy), y);
  await page.waitForTimeout(1400);
}

// desktop: hero top -> pinned mid -> pinned late -> deals -> calculator
let page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
page.on("console", (m) => {
  if (m.type() === "error") console.log("CONSOLE ERROR:", m.text());
});
await page.goto(base, { waitUntil: "networkidle" });
await page.waitForTimeout(3000);
await page.screenshot({ path: out + "anim-home-hero.png" });

await scrollTo(page, 900);
await page.screenshot({ path: out + "anim-home-pinned-mid.png" });

await scrollTo(page, 2100);
await page.screenshot({ path: out + "anim-home-pinned-late.png" });

await page.evaluate(() => document.querySelector("#deals")?.scrollIntoView());
await page.waitForTimeout(2200);
await page.screenshot({ path: out + "anim-home-deals.png" });

await page.evaluate(() => document.querySelector("#how")?.scrollIntoView());
await page.waitForTimeout(2200);
await page.screenshot({ path: out + "anim-home-steps.png" });

await page.evaluate(() => document.querySelector("#calculator")?.scrollIntoView());
await page.waitForTimeout(2200);
await page.screenshot({ path: out + "anim-home-calculator.png" });
await page.close();

// mobile hero + pinned mid
page = await browser.newPage({ viewport: { width: 390, height: 844 } });
await page.goto(base, { waitUntil: "networkidle" });
await page.waitForTimeout(3000);
await page.screenshot({ path: out + "anim-home-mobile.png" });
await scrollTo(page, 1500);
await page.screenshot({ path: out + "anim-home-mobile-mid.png" });
const overflow = await page.evaluate(
  () => document.documentElement.scrollWidth - document.documentElement.clientWidth
);
console.log("mobile horizontal overflow px:", overflow);
await page.close();

await browser.close();
console.log("done");
