/**
 * Feature verification: Mere Cards, Konsa Card quiz, alerts, ordering,
 * ghalti report, qareeb ki deals. Assumes `npm start` on :3100.
 * Screenshots → ~/workspace/bachatcard/feat-*.png
 */
import { chromium } from "playwright-core";
import { promises as fs } from "node:fs";

const exe =
  process.env.HOME +
  "/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell";
const base = "http://localhost:3100";
const out = (n) => `${process.env.HOME}/workspace/bachatcard/feat-${n}.png`;

const results = [];
const check = (name, ok, extra = "") => {
  results.push(`${ok ? "PASS" : "FAIL"} ${name}${extra ? " — " + extra : ""}`);
  console.log(results[results.length - 1]);
};

const browser = await chromium.launch({
  executablePath: exe,
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
const ctx = await browser.newContext({
  viewport: { width: 1280, height: 900 },
  geolocation: { latitude: 31.5497, longitude: 74.3436 }, // Lahore
  permissions: ["geolocation"],
});
const page = await ctx.newPage();
page.on("console", (m) => {
  if (m.type() === "error") console.log("CONSOLE ERROR:", m.text());
});
page.on("pageerror", (e) => console.log("PAGE ERROR:", e.message));

/* ---------- 1. Mere Cards: select cards → personalized deals ---------- */
await page.goto(`${base}/mere-cards`, { waitUntil: "networkidle" });
await page.waitForTimeout(1200);
const trust = await page.locator("text=Koi card number nahi, sirf card ka naam").count();
check("mere-cards trust copy", trust > 0);

// search a bank and tick first two cards
const search = page.locator('input[type="search"], input[placeholder*="dhoondein" i], input[placeholder*="search" i]').first();
await search.fill("HBL");
await page.waitForTimeout(600);
const boxes = page.locator('input[type="checkbox"]:visible');
const boxCount = await boxes.count();
check("mere-cards checkboxes visible after search", boxCount > 0, `${boxCount} boxes`);
await boxes.nth(0).check();
if (boxCount > 1) await boxes.nth(1).check();
await page.waitForTimeout(800);
const saved = await page.evaluate(() => localStorage.getItem("bachatcard:my-cards"));
check("my-cards saved to localStorage", !!saved && JSON.parse(saved).length >= 1, saved);
const dealsHeading = await page.locator("text=Aap ke cards ki deals").count();
check("personalized deals section", dealsHeading > 0);
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight * 0.45));
await page.waitForTimeout(900);
await page.screenshot({ path: out("mere-cards") });

// header count badge
await page.goto(`${base}/deals`, { waitUntil: "networkidle" });
await page.waitForTimeout(1000);
const badge = await page.locator("text=Aap ke card par").count();
check("deal cards show my-card badge", badge > 0, `${badge} badges`);

/* ---------- 2. Qareeb ki deals: geolocation → Lahore filter ---------- */
await page.evaluate(() => {
  localStorage.removeItem("bachatcard:city");
  localStorage.removeItem("bachatcard:only-my-city");
});
await page.reload({ waitUntil: "networkidle" });
await page.waitForTimeout(800);
await page.locator("text=Meri location se dhoondein").first().click();
await page.waitForTimeout(1500);
const citySaved = await page.evaluate(() => localStorage.getItem("bachatcard:city"));
check("geolocation sets nearest city (lahore)", citySaved === "lahore", String(citySaved));
const onlyCity = await page.evaluate(() => localStorage.getItem("bachatcard:only-my-city"));
check("only-my-city toggle on", onlyCity === "1");
await page.screenshot({ path: out("deals-nearby") });

/* ---------- 3. Konsa card quiz ---------- */
await page.goto(`${base}/konsa-card`, { waitUntil: "networkidle" });
await page.waitForTimeout(1000);
// pick khana (first category option containing Khana)
await page.locator("button:has-text('Khana')").first().click();
const submitBtn = page.locator("button:has-text('Mere liye card dhoondein')").first();
await submitBtn.click();
await page.waitForTimeout(1200);
const recs = await page.locator("text=deals,").count();
const addBtns = await page.locator("button:has-text('Mere Cards mein add')").count();
check("quiz recommendations with reasons", recs > 0 || addBtns > 0, `reasons=${recs} addBtns=${addBtns}`);
await page.evaluate(() => window.scrollTo(0, 500));
await page.waitForTimeout(700);
await page.screenshot({ path: out("konsa-card") });

/* ---------- 4. Alerts subscribe ---------- */
await page.goto(`${base}/alerts`, { waitUntil: "networkidle" });
await page.waitForTimeout(800);
await page.locator('input[type="email"]').first().fill("test-alerts@example.com");
await page.locator("button:has-text('Deal alerts on karein')").click();
await page.waitForTimeout(1500);
const subDone = await page.locator("text=Subscription save ho gayi").count();
check("alerts subscribe success", subDone > 0);
await page.screenshot({ path: out("alerts") });
const alertsFile = JSON.parse(
  await fs.readFile(`${process.env.HOME}/workspace/bachatcard/site/data/alerts.json`, "utf8")
);
check("alert saved to data/alerts.json", alertsFile.some((a) => a.email === "test-alerts@example.com"));

/* ---------- 5. Ghalti report on a deal card ---------- */
await page.goto(`${base}/deals`, { waitUntil: "networkidle" });
await page.waitForTimeout(1000);
await page.locator("button:has-text('Ghalti report karein')").first().click();
await page.waitForTimeout(600);
await page.locator("text=Ye deal khatam ho gayi hai").click();
await page.locator("button:has-text('Report bhejein')").click();
await page.waitForTimeout(1500);
const reportDone = await page.locator("text=Shukriya!").count();
check("report submitted thank-you", reportDone > 0);
await page.screenshot({ path: out("report") });
const reportsFile = JSON.parse(
  await fs.readFile(`${process.env.HOME}/workspace/bachatcard/site/data/reports.json`, "utf8")
);
check("report saved to data/reports.json", reportsFile.length > 0, `${reportsFile.length} reports`);
await page.keyboard.press("Escape");

/* ---------- 6. Ordering flow ---------- */
await page.goto(`${base}/merchants/kababjees`, { waitUntil: "networkidle" });
await page.waitForTimeout(1000);
const orderLink = page.locator("a:has-text('Order karein')").first();
check("merchant page has Order karein", (await orderLink.count()) > 0);
await orderLink.click();
await page.waitForTimeout(1500);
check("order page url", page.url().includes("/order/kababjees"), page.url());
// add items: click first two + buttons
const plus = page.locator("button[aria-label*='cart mein shamil karein']");
const plusCount = await plus.count();
check("menu qty controls", plusCount > 0, `${plusCount}`);
await plus.nth(0).click();
await plus.nth(0).click();
if (plusCount > 1) await plus.nth(1).click();
await page.waitForTimeout(800);
await page.screenshot({ path: out("order-menu") });
// checkout form
await page.locator('input[placeholder*="Ahmed Raza"]').first().fill("Test User");
await page.locator('input[placeholder*="03xx"]').first().fill("0300-1234567");
await page.locator('textarea[placeholder*="Ghar number"]').first().fill("House 1, Street 2, DHA Lahore");
await page.waitForTimeout(400);
await page.screenshot({ path: out("order-cart") });
const orderBtn = page.locator("button:has-text('Order request bhejein')").last();
await orderBtn.click();
await page.waitForTimeout(2000);
const confirmed = await page.locator("text=/BC-\\d{4}-\\d{4}/").count();
check("order confirmation with order number", confirmed > 0);
const savings = await page.locator("text=bachat").count();
check("confirmation shows savings", savings > 0);
await page.screenshot({ path: out("order-confirmation") });
const ordersFile = JSON.parse(
  await fs.readFile(`${process.env.HOME}/workspace/bachatcard/site/data/orders.json`, "utf8")
);
const last = ordersFile[ordersFile.length - 1];
const mathOk =
  last &&
  last.subtotal - last.discountAmount === last.total &&
  last.discountAmount ===
    Math.min(Math.round((last.subtotal * last.discountPercent) / 100), last.cap ?? Infinity);
check("order saved + discount math correct", !!mathOk, JSON.stringify(last && {
  subtotal: last.subtotal, pct: last.discountPercent, cap: last.cap,
  discount: last.discountAmount, total: last.total,
}));

/* ---------- 7. Mobile overflow on new pages ---------- */
const mob = await browser.newPage({ viewport: { width: 390, height: 844 } });
for (const p of ["/mere-cards", "/konsa-card", "/alerts", "/order/kababjees", "/"]) {
  await mob.goto(`${base}${p}`, { waitUntil: "networkidle" });
  await mob.waitForTimeout(900);
  const overflow = await mob.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth
  );
  check(`mobile overflow ${p}`, overflow <= 0, `${overflow}px`);
}
await mob.goto(`${base}/mere-cards`, { waitUntil: "networkidle" });
await mob.waitForTimeout(900);
await mob.screenshot({ path: out("mere-cards-mobile") });

await browser.close();
console.log("\n=== SUMMARY ===");
console.log(results.join("\n"));
const fails = results.filter((r) => r.startsWith("FAIL")).length;
console.log(fails ? `${fails} FAILURES` : "ALL PASS");
process.exit(fails ? 1 : 0);
