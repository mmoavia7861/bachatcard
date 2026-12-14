// Security headless test: XSS payloads text ke tor par, admin lockout,
// PBKDF2 migration, CSP console saaf, animations chal rahi hain.
import { chromium } from "playwright-core";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";

const OUT = path.resolve("out");
const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".txt": "text/plain", ".svg": "image/svg+xml",
  ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2", ".xml": "application/xml" };

const server = createServer(async (req, res) => {
  try {
    let url = decodeURIComponent(new URL(req.url, "http://x").pathname);
    if (!url.startsWith("/bachatcard")) { res.writeHead(404); return res.end(); }
    url = url.slice("/bachatcard".length) || "/";
    if (url.endsWith("/")) url += "index.html";
    const file = path.join(OUT, url);
    const data = await readFile(file);
    res.writeHead(200, { "Content-Type": MIME[path.extname(file)] ?? "application/octet-stream" });
    res.end(data);
  } catch { res.writeHead(404); res.end("nf"); }
});
await new Promise((r) => server.listen(0, r));
const base = `http://127.0.0.1:${server.address().port}/bachatcard`;

const browser = await chromium.launch({
  executablePath: `${process.env.HOME}/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell`,
});
const page = await browser.newPage();
const results = [];
const check = (name, ok, extra = "") => { results.push([name, ok, extra]); console.log(ok ? "PASS" : "FAIL", name, extra); };
let dialogFired = false;
page.on("dialog", async (d) => { dialogFired = true; await d.dismiss(); });
const consoleErrors = [];
page.on("console", (m) => { if (m.type() === "error") consoleErrors.push(m.text()); });
page.on("pageerror", (e) => consoleErrors.push(String(e)));

// 1. Homepage + CSP: koi CSP violation / page error nahi, hero maujood
await page.goto(base + "/", { waitUntil: "networkidle" });
await page.waitForTimeout(2500);
const cspErrors = consoleErrors.filter((e) => /content security policy|refused to/i.test(e));
check("homepage CSP violations nahi", cspErrors.length === 0, cspErrors.join(" | ").slice(0, 200));
check("homepage console errors nahi", consoleErrors.length === 0, consoleErrors.join(" | ").slice(0, 200));
check("hero headline maujood", (await page.locator("h1").first().innerText()).length > 0);

// 2. Search XSS reflection
const payload = `<img src=x onerror=alert(1)><script>alert(2)</script>`;
await page.goto(`${base}/deals/?q=${encodeURIComponent(payload)}`, { waitUntil: "networkidle" });
await page.waitForTimeout(800);
check("search XSS execute nahi huwa", !dialogFired);
const injected = await page.evaluate(() =>
  [...document.querySelectorAll("img")].some((i) => i.getAttribute("src") === "x"));
check("search payload DOM mein inject nahi huwa", !injected);

// 3. Feedback XSS -> admin inbox mein text ke tor par
await page.goto(base + "/?feedback=1", { waitUntil: "networkidle" });
await page.waitForTimeout(1000);
const ta = page.locator("textarea").first();
if (await ta.count()) {
  await ta.fill(payload);
  const star = page.locator("button[aria-label*='star' i], button:has-text('★')").first();
  if (await star.count()) await star.click().catch(() => {});
  await page.locator("button:has-text('Feedback bhejein')").first().click();
  await page.waitForTimeout(800);
}
check("feedback submit par XSS nahi chala", !dialogFired);
const savedFeedback = await page.evaluate(() => localStorage.getItem("bachatcard:feedback") ?? "");
check("feedback localStorage mein save huwa", savedFeedback.includes("onerror"));

// 4. Admin: password set (PBKDF2), logout, ghalat attempts -> lockout
await page.goto(base + "/admin/", { waitUntil: "networkidle" });
await page.waitForTimeout(600);
await page.fill("#admin-pw", "test-password-123");
const pw2 = page.locator("#admin-pw2");
if (await pw2.count()) await pw2.fill("test-password-123");
await page.locator("button[type=submit]").click();
await page.waitForTimeout(1200);
const storedHash = await page.evaluate(() => localStorage.getItem("bachatcard:admin-password-hash") ?? "");
check("password PBKDF2 format mein save", storedHash.startsWith("pbkdf2$210000$"), storedHash.slice(0, 24));
check("admin dashboard khula", (await page.locator("text=Dashboard").count()) > 0);

// inbox feedback text render
await page.locator("button:has-text('Orders / Alerts')").click();
await page.waitForTimeout(500);
await page.locator("button:has-text('Feedback (')").click();
await page.waitForTimeout(500);
check("admin inbox mein feedback payload text ke tor par", (await page.locator(`text=onerror`).count()) > 0);
check("admin render par XSS nahi chala", !dialogFired);

await page.locator("button:has-text('Logout')").click();
await page.waitForTimeout(500);
let lockedMsg = "";
for (let i = 0; i < 6; i++) {
  await page.fill("#admin-pw", "wrong-password");
  await page.locator("button[type=submit]").click();
  await page.waitForTimeout(700);
  lockedMsg = await page.locator("body").innerText().catch(() => "");
  if (/locked|Too many/i.test(lockedMsg)) break;
}
check("5 ghalat attempts par lockout", /locked|Too many/i.test(lockedMsg));
// sahi password bhi lock ke doran nahi chalna chahiye
await page.fill("#admin-pw", "test-password-123");
await page.locator("button[type=submit]").click();
await page.waitForTimeout(700);
const stillLocked = await page.locator("body").innerText().catch(() => "");
check("lock ke doran sahi password bhi ruka", /Too many/i.test(stillLocked));

// 5. Purana SHA-256 hash migration
await page.evaluate(async () => {
  localStorage.removeItem("bachatcard:admin-login-attempts");
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("legacy-pass-9"));
  const hex = [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
  localStorage.setItem("bachatcard:admin-password-hash", hex);
  sessionStorage.clear();
});
await page.reload({ waitUntil: "networkidle" });
await page.waitForTimeout(600);
await page.fill("#admin-pw", "legacy-pass-9");
await page.locator("button[type=submit]").click();
await page.waitForTimeout(1200);
const migrated = await page.evaluate(() => localStorage.getItem("bachatcard:admin-password-hash") ?? "");
check("purana SHA-256 hash PBKDF2 mein migrate", migrated.startsWith("pbkdf2$"));

await browser.close();
server.close();
const failed = results.filter((r) => !r[1]);
console.log(`\n${results.length - failed.length}/${results.length} PASS`);
process.exit(failed.length ? 1 : 0);
