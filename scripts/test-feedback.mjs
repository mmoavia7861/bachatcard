// Feedback popup headless test: force trigger -> submit -> saved -> admin shows it
// -> dismiss remembered (30 din). Static export (out/) local serve karta hai.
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
await new Promise((r) => server.listen(3211, r));

const results = [];
const check = (name, ok, extra = "") => {
  results.push(ok);
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${extra ? " — " + extra : ""}`);
};

const browser = await chromium.launch({
  executablePath: process.env.HOME + "/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell",
  args: ["--no-sandbox"],
});
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
const page = await ctx.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));
page.on("dialog", (d) => d.accept());

// 1. Force trigger (?feedback=1)
await page.goto("http://localhost:3211/bachatcard/?feedback=1", { waitUntil: "networkidle" });
await page.waitForSelector("text=BachatCard kaisa laga?");
check("popup force trigger", true);
await page.waitForTimeout(600);
await page.screenshot({ path: process.env.HOME + "/workspace/bachatcard/feedback-popup.png" });

// 2. Rating + chip + text, submit
await page.getByRole("radio", { name: "5 star" }).click();
await page.getByRole("button", { name: "Deals achi hain" }).click();
await page.fill('textarea[aria-label="Apni raaye likhein"]', "Bohat achi website hai, deals saaf likhi hain.");
await page.fill('input[aria-label="Naam (optional)"]', "Test User");
await page.getByRole("button", { name: "Feedback bhejein" }).click();
await page.waitForSelector("text=Shukriya!");
check("submit thank-you state", true);

const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("bachatcard:feedback") ?? "[]"));
check("saved to localStorage", saved.length === 1 && saved[0].rating === 5 && saved[0].chips.includes("deals-achi"),
  JSON.stringify(saved[0] ?? {}));
const seen = await page.evaluate(() => localStorage.getItem("bachatcard:feedback-popup-seen"));
check("seen timestamp saved", !!seen);

// 3. Dismiss remembered: reload without force -> popup nahi aana chahiye
await page.waitForTimeout(3000);
await page.goto("http://localhost:3211/bachatcard/deals/", { waitUntil: "networkidle" });
await page.waitForTimeout(2000);
check("dismiss remembered (no popup)", (await page.locator("text=BachatCard kaisa laga?").count()) === 0);

// 4. Admin mein feedback nazar aaye
await page.setViewportSize({ width: 1280, height: 900 });
await page.goto("http://localhost:3211/bachatcard/admin/", { waitUntil: "networkidle" });
await page.fill("#admin-pw", "test1234");
await page.fill("#admin-pw2", "test1234");
await page.click('button[type="submit"]');
await page.waitForSelector("text=Verified deals");
const dashText = await page.locator("main").innerText();
check("dashboard pending includes feedback", /Feedback:\s*1/.test(dashText));
await page.getByRole("button", { name: /Orders \/ Alerts \/ Reports \/ Feedback/ }).click();
await page.getByRole("button", { name: /Feedback \(1\)/ }).click();
await page.waitForSelector("text=Average rating");
const inboxText = await page.locator("main").innerText();
check("admin feedback list", inboxText.includes("5.0") && inboxText.includes("Bohat achi website hai") && inboxText.includes("Deals achi hain"));
await page.screenshot({ path: process.env.HOME + "/workspace/bachatcard/feedback-admin.png" });

// 5. Mark done + delete
await page.getByRole("button", { name: "Mark as done" }).click();
await page.waitForSelector("text=Mark as new");
check("mark done", true);
await page.getByRole("button", { name: "Delete" }).click();
await page.waitForTimeout(500);
const afterDelete = await page.evaluate(() => JSON.parse(localStorage.getItem("bachatcard:feedback") ?? "[]"));
check("delete works", afterDelete.length === 0);

// 6. Admin par popup kabhi nahi (force ke saath bhi)
await page.goto("http://localhost:3211/bachatcard/admin/?feedback=1", { waitUntil: "networkidle" });
await page.waitForTimeout(1500);
check("no popup on admin", (await page.locator("text=BachatCard kaisa laga?").count()) === 0);

check("no page errors", errors.length === 0, errors.join("; "));
await browser.close();
server.close();
console.log(results.every(Boolean) ? "ALL PASS" : "SOME FAILED");
process.exit(results.every(Boolean) ? 0 : 1);
