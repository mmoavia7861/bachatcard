import type { NextConfig } from "next";

/**
 * STATIC_EXPORT=1 par GitHub Pages ke liye static export banta hai
 * (scripts/build-static.sh). Aam build (paid hosting) mein API routes
 * aur server features waisay hi chalte hain.
 */
const staticExport = process.env.STATIC_EXPORT === "1";

/**
 * Security headers — sirf server (paid) hosting par lagte hain, kyun ke
 * GitHub Pages custom headers nahi deta. Wahan CSP meta tag se aata hai
 * (src/app/layout.tsx) aur baaki headers domain ke saath Cloudflare se
 * aayein ge — exact values README ke "Security" hisay mein hain.
 */
const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "font-src 'self' data:",
      "connect-src 'self'",
      "worker-src 'self'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'",
      "upgrade-insecure-requests",
    ].join("; "),
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), payment=(), usb=(), geolocation=(self)",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  cacheComponents: !staticExport,
  partialPrefetching: !staticExport,
  // Production source maps kabhi publish nahi — asal code browser mein na jaye.
  productionBrowserSourceMaps: false,
  poweredByHeader: false,
  ...(staticExport
    ? {
        output: "export" as const,
        // GitHub Pages project site subpath par hai (username.github.io/bachatcard).
        // Custom domain (bachatcard.pk) lagne par BASE_PATH khaali kar dein.
        basePath: process.env.BASE_PATH ?? "/bachatcard",
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {
        async headers() {
          return [{ source: "/:path*", headers: securityHeaders }];
        },
      }),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
