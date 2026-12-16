// Admin panel headless test: login -> dashboard -> add offer draft -> export -> inbox
import { chromium } from "playwright-core";
import { createServer } from "http";
import { readFile } from "fs/promises";
import { extname, join } from "path";

const root = new URL("../out", import.meta.url).pathname;
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".txt": "text/plain", ".xml": "application/xml", ".woff2": "font/woff2" };
const server = createServer(async (req, res) => {
  let p = decodeURIComponent(new URL(req.url, "http://x").pathname).replace(/^\/bachatcard/, "");
  if (p.endsWith("/")) p += "index.html";
  try {
    const data = await readFile(join(root, p));
    res.writeHead(200, { "content-type": types[extname(p)] ?? "application/octet-stream" });
    res.end(data);
  } catch { res.writeHead(404); res.end("nf"); }
});
await new Promise((r) => server.listen(3210, r));

const browser = await chromium.launch({
  executablePath: process.env.HOME + "/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell",
});
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, acceptDownloads: true });
const page = await ctx.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));
page.on("dialog", (d) => d.accept());

await page.goto("http://localhost:3210/bachatcard/admin/", { waitUntil: "networkidle" });
await page.screenshot({ path: "../admin-login.png" });
await page.fill("#admin-pw", "test1234");
await page.fill("#admin-pw2", "test1234");
await page.click('button[type="submit"]');
await page.waitForSelector("text=Verified deals");
console.log("dashboard OK:", await page.locator("text=1202").first().textContent());
await page.screenshot({ path: "../admin-dashboard.png" });

// Deals: add offer
await page.click("text=Deals >> nth=0");
await page.click("text=+ Nayi deal");
await page.locator("form select").nth(2).selectOption({ index: 1 });
await page.locator('form input[type="number"]').first().fill("33");
await page.click("text=Draft mein save karein");
await page.waitForSelector("text=Nayi deal draft mein add ho gayi");
console.log("add offer OK");
await page.screenshot({ path: "../admin-deals.png" });

// Publish export
await page.getByRole("button", { name: "Publish (1)" }).click();
await page.waitForTimeout(500);
await page.screenshot({ path: "../admin-publish-debug.png" });
console.log("publish page text:", (await page.locator("main").innerText()).slice(0, 300));
const [download] = await Promise.all([
  page.waitForEvent("download"),
  page.getByRole("button", { name: /Publish ke liye export/ }).click(),
]);
const path = await download.path();
const json = JSON.parse(await readFile(path, "utf8"));
console.log("export OK: offers =", json.offers.length, "stats =", JSON.stringify(json.stats));
await page.screenshot({ path: "../admin-publish.png" });

// Inbox with seeded demo order
await page.evaluate(() => {
  localStorage.setItem("bachatcard:orders", JSON.stringify([
    { name: "Test User", phone: "0300-0000000", total: 2325, savedAt: new Date().toISOString(), mode: "local-demo" },
  ]));
});
await page.click("text=Orders / Alerts / Reports");
await page.waitForSelector("text=Test User");
console.log("inbox OK");
await page.screenshot({ path: "../admin-inbox.png" });

// Mobile dashboard
await page.setViewportSize({ width: 390, height: 844 });
await page.click("text=Dashboard");
await page.waitForTimeout(400);
await page.screenshot({ path: "../admin-mobile.png" });
const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
console.log("mobile overflow px:", overflow);
console.log("page errors:", errors.length ? errors : "none");
await browser.close();
server.close();
