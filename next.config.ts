import type { NextConfig } from "next";

/**
 * STATIC_EXPORT=1 par GitHub Pages ke liye static export banta hai
 * (scripts/build-static.sh). Aam build (paid hosting) mein API routes
 * aur server features waisay hi chalte hain.
 */
const staticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  cacheComponents: !staticExport,
  partialPrefetching: !staticExport,
  ...(staticExport
    ? {
        output: "export" as const,
        // GitHub Pages project site subpath par hai (username.github.io/bachatcard).
        // Custom domain (bachatcard.pk) lagne par BASE_PATH khaali kar dein.
        basePath: process.env.BASE_PATH ?? "/bachatcard",
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {}),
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
