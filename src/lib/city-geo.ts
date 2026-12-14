/**
 * Shehron ke coordinates — "qareeb ki deals" ke liye.
 * Browser geolocation se sab se qareeb wala listed sheher dhoondte hain.
 * Coordinates sheher ke markaz ke taqreebi hain (public maloomat).
 */

import { cities } from "@/lib/data";

/** slug → [latitude, longitude] */
export const cityCoords: Record<string, [number, number]> = {
  karachi: [24.8608, 67.0011],
  lahore: [31.5497, 74.3436],
  islamabad: [33.7294, 73.0931],
  rawalpindi: [33.5651, 73.0169],
  faisalabad: [31.4504, 73.135],
  multan: [30.1575, 71.5249],
  peshawar: [34.0151, 71.5249],
  hyderabad: [25.396, 68.3578],
  quetta: [30.1798, 66.975],
  gujranwala: [32.1877, 74.1945],
  sialkot: [32.4945, 74.5229],
  bahawalpur: [29.3544, 71.6911],
  sargodha: [32.0836, 72.6711],
  sukkur: [27.7052, 68.8574],
  larkana: [27.557, 68.2264],
  "rahim-yar-khan": [28.4212, 70.2989],
  sheikhupura: [31.7167, 73.985],
  jhang: [31.2781, 72.3317],
  "dera-ghazi-khan": [30.0561, 70.6403],
  gujrat: [32.5742, 74.0789],
  sahiwal: [30.6706, 73.1064],
  "wah-cantt": [33.7715, 72.7511],
  mardan: [34.1989, 72.0404],
  kasur: [31.1187, 74.4503],
  okara: [30.8138, 73.4534],
  mingora: [34.7717, 72.3602],
  nawabshah: [26.2442, 68.41],
  chiniot: [31.72, 72.9783],
  kotri: [25.3667, 68.3167],
  kamoke: [31.9747, 74.2233],
  hafizabad: [32.07, 73.69],
  sadiqabad: [28.3062, 70.1306],
  attock: [33.7667, 72.3667],
  bhakkar: [31.6333, 71.0667],
  haripur: [33.9946, 72.9106],
  kharian: [32.8167, 73.8833],
  murree: [33.907, 73.3943],
  muzaffarabad: [34.37, 73.4711],
};

export function haversineKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

/**
 * Diye gaye coordinates se sab se qareeb listed sheher ka slug.
 * Agar sab se qareeb sheher bhi 150 km se door hai to null —
 * hum ghalat sheher zabardasti nahi lagate.
 */
export function nearestCitySlug(lat: number, lng: number): string | null {
  let best: string | null = null;
  let bestKm = Infinity;
  for (const city of cities) {
    const coords = cityCoords[city.slug];
    if (!coords) continue;
    const km = haversineKm(lat, lng, coords[0], coords[1]);
    if (km < bestKm) {
      bestKm = km;
      best = city.slug;
    }
  }
  return bestKm <= 150 ? best : null;
}
