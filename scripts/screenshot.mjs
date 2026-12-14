import { chromium } from "playwright-core";

const exe =
  process.env.HOME +
  "/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell";
const base = "http://localhost:3100/";

const browser = await chromium.launch({
  executablePath: exe,
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});

// desktop hero
let page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
page.on("console", (m) => {
  if (m.type() === "error") console.log("CONSOLE ERROR:", m.text());
});
await page.goto(base, { waitUntil: "networkidle" });
await page.waitForTimeout(3500);
await page.screenshot({ path: process.env.HOME + "/workspace/bachatcard/design-home-desktop.png" });

// deals section (scroll so ScrollTrigger reveals fire)
await page.evaluate(() => document.querySelector("#deals")?.scrollIntoView());
await page.waitForTimeout(2200);
await page.screenshot({ path: process.env.HOME + "/workspace/bachatcard/design-home-deals.png" });

// calculator / dark section
await page.evaluate(() => document.querySelector("#calculator")?.scrollIntoView());
await page.waitForTimeout(2200);
await page.screenshot({ path: process.env.HOME + "/workspace/bachatcard/design-home-calculator.png" });
await page.close();

// mobile hero
page = await browser.newPage({ viewport: { width: 390, height: 844 } });
await page.goto(base, { waitUntil: "networkidle" });
await page.waitForTimeout(3500);
await page.screenshot({ path: process.env.HOME + "/workspace/bachatcard/design-home-mobile.png" });
const overflow = await page.evaluate(
  () => document.documentElement.scrollWidth - document.documentElement.clientWidth
);
console.log("mobile horizontal overflow px:", overflow);
await page.close();

await browser.close();
console.log("done");
