import { chromium } from "playwright-core";
const exe = process.env.HOME + "/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell";
const b = await chromium.launch({ executablePath: exe, args: ["--no-sandbox"] });
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.goto("file:///tmp/og.html");
await p.waitForTimeout(600);
await p.screenshot({ path: process.env.HOME + "/workspace/bachatcard/site/public/og-image.jpg", type: "jpeg", quality: 88 });
await b.close();
