import { chromium } from "playwright-core";
import { renameSync } from "node:fs";

const exe =
  process.env.HOME +
  "/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell";
const out = process.env.HOME + "/workspace/bachatcard/";

const browser = await chromium.launch({
  executablePath: exe,
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
const context = await browser.newContext({
  viewport: { width: 1280, height: 800 },
  recordVideo: { dir: process.env.HOME + "/workspace/bachatcard/.tmp/video", size: { width: 1280, height: 800 } },
});
const page = await context.newPage();
await page.goto("http://localhost:3100/", { waitUntil: "networkidle" });
await page.waitForTimeout(2200);
// smooth scroll through the pinned sequence, then a bit beyond
await page.evaluate(async () => {
  const total = 3400;
  const steps = 170;
  for (let i = 1; i <= steps; i++) {
    window.scrollTo(0, (total * i) / steps);
    await new Promise((r) => setTimeout(r, 55));
  }
});
await page.waitForTimeout(900);
const video = page.video();
await context.close();
const path = await video.path();
renameSync(path, out + "anim-home-scroll.webm");
await browser.close();
console.log("video saved");
