// og-image.svg se og-image.png banata hai (1200x630).
// WhatsApp/Facebook/X SVG og:image aksar render nahi karte, is liye share
// preview ke liye PNG chahiye. Binary file repo mein push nahi ho sakti,
// is liye PNG har build (CI samet) par yahin generate hoti hai.
// Fail-soft: agar generation na ho sakay to warning de kar build aage
// barh jata hai aur SVG fallback reh jata hai.
import { readFileSync, writeFileSync } from "node:fs";

try {
  const { Resvg } = await import("@resvg/resvg-js");
  const svg = readFileSync(new URL("../public/og-image.svg", import.meta.url), "utf8");
  const resvg = new Resvg(svg, {
    fitTo: { mode: "width", value: 1200 },
    font: { loadSystemFonts: true },
  });
  const png = resvg.render().asPng();
  writeFileSync(new URL("../public/og-image.png", import.meta.url), png);
  console.log(`og-image.png tayyar hai (${png.length} bytes, 1200x630)`);
} catch (err) {
  console.warn(
    `WARNING: og-image.png generate nahi ho saka (${err?.message ?? err}) — SVG fallback istemal hoga.`
  );
}
