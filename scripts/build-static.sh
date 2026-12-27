#!/usr/bin/env bash
# GitHub Pages ke liye static export.
# API routes (alerts/orders/reports) static hosting par nahi chal saktein,
# is liye build ke doran unhein kuch dair ke liye side par rakhte hain —
# client code localStorage fallback + saaf demo message dikhata hai.
# Paid hosting par aam `npm run build` se API routes waisay hi kaam karein gi.
set -euo pipefail
cd "$(dirname "$0")/.."

API_DIR="src/app/api"
STASH="$(mktemp -d)/api"
restore() {
  if [ -d "$STASH" ]; then
    rm -rf "$API_DIR"
    mv "$STASH" "$API_DIR"
  fi
}
trap restore EXIT

if [ -d "$API_DIR" ]; then
  mv "$API_DIR" "$STASH"
fi

# Share preview ke liye og-image.png build par generate hoti hai (fail-soft).
node scripts/generate-og-png.mjs

# Merchant logos official websites se download karke self-host karo
# (remote logo CSP block kar deti thi — broken icon dikhta tha). Fail-soft:
# jo logo na mile us merchant ko monogram avatar milta hai.
node scripts/fetch-merchant-logos.mjs || echo "logo fetch fail — monogram fallback chalega"

export NEXT_PUBLIC_BASE_PATH="${BASE_PATH:-/bachatcard}"
export NEXT_PUBLIC_STATIC_EXPORT="1"
STATIC_EXPORT=1 npx next build
echo "Static export tayyar hai: out/"
