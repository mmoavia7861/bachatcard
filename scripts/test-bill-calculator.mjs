// Bill Calculator headless test — local static build (out/) par.
// Chalayein: npm run build:static ke baad node scripts/test-bill-calculator.mjs
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join } from "node:path";
import { chromium } from "playwright-core";

const ROOT = new URL("../out", import.meta.url).pathname;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".txt": "text/plain", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".ico": "image/x-icon", ".xml": "application/xml" };

const server = createServer(async (req, res) => {
  try {
    let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
    if (p.startsWith("/bachatcard")) p = p.slice("/bachatcard".length) || "/";
    let file = join(ROOT, p);
    const st = await stat(file).catch(() => null);
    if (st?.isDirectory()) file = join(file, "index.html");
    else if (!st && !extname(file)) file = join(file, "index.html");
    const body = await readFile(file);
    res.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404); res.end("not found");
  }
});
await new Promise((r) => server.listen(0, r));
const port = server.address().port;
const base = `http://127.0.0.1:${port}/bachatcard`;

let fail = 0;
const check = (name, cond, extra = "") => {
  console.log(`${cond ? "PASS" : "FAIL"} ${name} ${extra}`);
  if (!cond) fail++;
};

const browser = await chromium.launch({
  executablePath:
    process.env.CHROME_PATH ??
    `${process.env.HOME}/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell`,
});
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));

// 1. Merchant preselect via query (merchant page button wala rasta)
await page.goto(`${base}/bill-calculator/?merchant=pizza-bake&bill=2000`, { waitUntil: "networkidle" });
await page.waitForTimeout(800);
let text = await page.locator("main").innerText();
check("Pizza Bake preselect", text.includes("Pizza Bake par Rs. 2,000 ke bill ki tartib"));
check("55% Rs2000 = andazan Rs1,100 bachat", text.includes("andazan Rs. 1,100"), "");
check("dene hain Rs900", text.includes("Rs. 900"));
check("cap andaza note", text.includes("andaza bachat"));

// 2. Bill badlo live: 10000 => 5500 andaza
await page.fill("#bc-bill", "10000");
await page.waitForTimeout(400);
text = await page.locator("main").innerText();
check("bill live update Rs10,000 => Rs5,500", text.includes("Rs. 5,500"));

// 3. Category mode
await page.getByRole("tab", { name: "Category chunein" }).click();
await page.waitForTimeout(600);
text = await page.locator("main").innerText();
check("category results aaye", /deals, zyada bachat pehle/.test(text));
check("sab se zyada bachat banner", text.toLowerCase().includes("sab se zyada bachat"));

// 4. Merchant search dropdown
await page.getByRole("tab", { name: "Jagah chunein" }).click();
await page.fill("#bc-merchant", "kababjees");
await page.waitForTimeout(500);
const opt = page.locator("ul button", { hasText: "Kababjees" }).first();
check("search dropdown mein Kababjees", (await opt.count()) > 0);
await opt.click();
await page.waitForTimeout(600);
text = await page.locator("main").innerText();
check("Kababjees results", text.includes("Kababjees par"));

// 5. Sirf mere cards: card save karke reload, toggle default on
await page.evaluate(() => {
  localStorage.setItem("bachatcard:my-cards", JSON.stringify(["easypaisa-easy-paisa-debitcard"]));
});
await page.goto(`${base}/bill-calculator/?merchant=pizza-bake&bill=2000`, { waitUntil: "networkidle" });
await page.waitForTimeout(800);
const sw = page.getByRole("switch");
check("mere cards toggle default on", (await sw.getAttribute("aria-checked")) === "true");
text = await page.locator("main").innerText();
check("sirf Easypaisa deal, JazzCash nahi", text.includes("Easypaisa") && !text.includes("JazzCash Women"));
check("aap ke card par badge", text.toLowerCase().includes("aap ke card par"));

check("koi page error nahi", errors.length === 0, errors.join(" | "));
await page.screenshot({ path: "/tmp/bill-calculator-mobile.png", fullPage: false });
await browser.close();
server.close();
console.log(fail === 0 ? "ALL PASS" : `${fail} FAIL`);
process.exit(fail ? 1 : 0);
