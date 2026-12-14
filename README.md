# BachatCard.pk

Pakistan ke bank card discounts aik hi jagah — 797 verified deals, 25 banks aur
wallets, 474 jaghein, 20 cities (14 Dec 2026). Next.js 16 + React 19 + Tailwind 4.
Design: emerald/cream/gold, Fraunces + Inter, Roman Urdu copy. Data asal hai —
banks ki official websites se, har deal par cap/din/last-checked date.

## Local chalana

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # aam (server) build — API routes ke saath
npm run build:static   # GitHub Pages static export -> out/
npm run lint
```

## GitHub Pages par hosting (abhi ke liye)

Static export tayyar hai. API routes (alerts/orders/reports) static hosting par
nahi chal saktein, is liye wahan client localStorage fallback + saaf demo-mode
message dikhata hai. Paid hosting par aam build se API routes waisay hi chalengi.

Cheema ke steps:

1. GitHub par naya repository banayein, masalan `bachatcard` (public ya private —
   Pages private repo par paid plan maangta hai, public par free hai).
2. Is folder ka code repo mein push karein (`main` branch). `data/` folder
   gitignored hai — personal data kabhi commit nahi hoga.
3. Repo **Settings → Pages → Build and deployment → Source: GitHub Actions**
   select karein. `.github/workflows/deploy-pages.yml` pehle se maujood hai —
   har push par site khud build + deploy ho jayegi.
4. Site `https://<username>.github.io/bachatcard/` par live hogi.
   Note: canonical URLs `https://bachatcard.pk` par set hain — jab tak domain
   connect na ho, Google ke liye asal address github.io wala hoga; domain lagte
   hi sab theek ho jayega.

## Custom domain bachatcard.pk (register honay ke baad)

Domain abhi register nahi huwa (PKNIC par available check huwa tha,
~Rs. 2,100/saal, kam az kam 2 saal). Ye Cheema ka apna qadam hai —
registration ke liye CNIC aur payment chahiye hoti hai.

Registration ke steps:

1. PKNIC ki official website (pknic.net.pk) par account banayein, ya kisi
   PKNIC-accredited registrar se `bachatcard.pk` register karein
   (kam az kam 2 saal ke liye). Domain apne naam par rakhein.
2. Registrar ke DNS panel tak rasai confirm karein (A/CNAME records lagane
   ke liye chahiye hogi).
3. Neeche walay DNS + GitHub Pages steps karein.

Register karne ke baad:

1. Repo **Settings → Pages → Custom domain** mein `bachatcard.pk` likh kar save
   karein (GitHub khud `CNAME` file bana dega — is liye repo mein pehle se CNAME
   nahi rakha, warna github.io preview toot sakta tha).
2. PKNIC/registrar DNS mein ye records lagayein:
   - `A` records (apex `bachatcard.pk`): `185.199.108.153`, `185.199.109.153`,
     `185.199.110.153`, `185.199.111.153`
   - `CNAME` record: `www` → `<username>.github.io`
3. DNS phailne ke baad Pages settings mein **Enforce HTTPS** on kar dein.
4. `scripts/build-static.sh` mein `BASE_PATH` khaali kar dein
   (`BASE_PATH= npm run build:static` wala default hata kar) — custom
   domain par site root `/` se chalegi, `/bachatcard` subpath nahi hoga.
   Ye change push karte hi naya deploy ho jayega.
5. Google Search Console mein domain verify kar ke
   `https://bachatcard.pk/sitemap.xml` submit karein.

### support@bachatcard.pk email

Domain register honay tak ye email kaam nahi karti (contact page par
likha hai, lekin mailbox maujood nahi — email bounce hogi). Domain ke
baad:

1. Kisi email hosting par `support@bachatcard.pk` mailbox banayein
   (registrar ki email service, Google Workspace, ya Zoho Mail free tier).
2. DNS mein provider ke diye huway **MX records** lagayein, saath mein
   **SPF** (TXT) aur **DKIM** records bhi — warna email spam mein jayegi.
3. Apne personal email se test email bhej kar confirm karein ke
   support@ par aati hai aur wahan se jawab bhi jata hai.

## Paid hosting par jana (baad mein)

`npm run build` + `npm start` kisi bhi Node hosting (VPS waghera) par chalega —
API routes (alerts/orders/reports) server par save hongi, demo-mode message
khud khatam ho jayega. Data abhi JSON files (`data/`) mein hai; baray scale par
database lagana hoga.

## Data

- `src/lib/data.ts` — banks/cities/categories/merchants/cards/offers (asal data,
  raw files `~/workspace/bachatcard/data-raw/` mein source URLs ke saath).
- Numbers hamesha asal listed ginati — `SITE_STATS` mein, site-wide aik jaisay.
- Jo maloomat bank ne nahi di (cap/expiry), wo invent nahi hoti.

## Security

Poori tafseel: `~/workspace/bachatcard/security-report-2026-12-15.md`.
Mukhtasar: site static hai (GitHub Pages) — server/database hi nahi jisay
hack kiya jaye, ye sab se bari hifazat hai. Code mein: CSP meta tag,
JSON-LD escaping, React ki default XSS hifazat (koi unsafe HTML nahi),
admin password PBKDF2 hash + login lockout + session timeout, API routes
par validation/rate-limit/body-size cap (paid hosting ke liye), koi
secret/personal data repo mein nahi (`data/` + `.env*` gitignored).

### Domain ke saath Cloudflare (free) — baaki headers + DDoS hifazat

GitHub Pages custom HTTP headers nahi deta. `bachatcard.pk` register
honay ke baad domain Cloudflare (free plan) ke peechay lagayein:

1. Cloudflare par site add karein, PKNIC/registrar par nameservers
   Cloudflare ke diye huway laga dein.
2. DNS: `A` records `185.199.108.153`, `185.199.109.153`,
   `185.199.110.153`, `185.199.111.153` (proxied/orange cloud ON),
   `CNAME www` → `mmoavia7861.github.io` (proxied).
3. SSL/TLS mode: **Full (strict)**; "Always Use HTTPS" ON;
   HSTS: max-age 12 months, includeSubDomains ON (preload baad mein,
   soch kar — wapas lena mushkil hota hai).
4. Rules → Transform Rules → Modify Response Header — ye headers lagayein:
   - `Strict-Transport-Security: max-age=63072000; includeSubDomains`
   - `X-Frame-Options: DENY`
   - `X-Content-Type-Options: nosniff`
   - `Referrer-Policy: strict-origin-when-cross-origin`
   - `Permissions-Policy: camera=(), microphone=(), payment=(), usb=(), geolocation=(self)`
   - `Cross-Origin-Opener-Policy: same-origin`
   (CSP meta tag pehle se site mein hai; chahein to yehi policy header
   mein bhi laga dein, `frame-ancestors 'none'` jor kar.)
5. Security → Bots: "Bot Fight Mode" ON. Security → Settings:
   Security Level Medium. Rate limiting rule (free mein 1 rule):
   `/api/*` par 20 requests/minute per IP — paid hosting par API ke liye.
6. Email ke liye MX/SPF/DKIM/DMARC records (support@ ke liye) — DMARC
   TXT: `v=DMARC1; p=quarantine; rua=mailto:support@bachatcard.pk`.

### Paid hosting par

`next.config.ts` ke `headers()` se saaray security headers khud lag
jayein ge. Us waqt lazmi: asal server-side admin auth (password server
par hashed, session cookie HttpOnly/Secure/SameSite), database, API rate
limit Cloudflare/Redis se, aur AdSense lagay to CSP mein Google ads ke
domains jorne hon ge (`pagead2.googlesyndication.com` waghera) warna ads
block hon ge. Dependencies har mahinay update karein
(`npm outdated` / GitHub Dependabot alerts ON rakhein) — Next.js ki
security releases waqt par lagana sab se ahem hai.
