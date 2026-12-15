/**
 * API guard — har public API route ke liye mushtarka hifazat:
 * - sirf JSON body, size cap ke saath (bara payload server ko na thakaye)
 * - per-IP rate limit (spam / brute-force rokne ke liye, in-memory)
 * - ghalti par saaf, aam message — andar ki tafseel (stack trace) kabhi nahi
 *
 * Note: in-memory rate limit aik hi server process ke liye hai. Baray
 * scale / paid hosting par Cloudflare ya Redis wala limiter lagega.
 */

const MAX_BODY_BYTES = 32 * 1024; // 32 KB — hamaray forms is se bohat chotay hain

type Bucket = { count: number; resetAt: number };
const buckets = new Map<string, Bucket>();

function clientIp(request: Request): string {
  const fwd = request.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim().slice(0, 64);
  return request.headers.get("x-real-ip")?.slice(0, 64) ?? "unknown";
}

/** true = request jaari rakhein, false = rate limit lag gayi. */
export function rateLimit(
  request: Request,
  route: string,
  max: number,
  windowMs = 10 * 60 * 1000
): boolean {
  const key = `${route}:${clientIp(request)}`;
  const now = Date.now();
  const bucket = buckets.get(key);
  if (!bucket || now >= bucket.resetAt) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    // Map be-hisaab na barhay — purani entries saaf kar dein.
    if (buckets.size > 5000) {
      for (const [k, v] of buckets) if (now >= v.resetAt) buckets.delete(k);
    }
    return true;
  }
  bucket.count += 1;
  return bucket.count <= max;
}

export function tooManyRequests(): Response {
  return Response.json(
    { ok: false, error: "Bohat zyada requests aa gayi hain — thodi dair baad dobara koshish karein." },
    { status: 429, headers: { "Retry-After": "600" } }
  );
}

/**
 * JSON body mehfooz tareeqay se parhein: content-type JSON ho, size cap
 * se zyada na ho, aur top-level object ho. Na-kami par null.
 */
export async function readJsonBody(
  request: Request,
  maxBytes: number = MAX_BODY_BYTES
): Promise<Record<string, unknown> | null> {
  const type = request.headers.get("content-type") ?? "";
  if (!type.toLowerCase().includes("application/json")) return null;
  const declared = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declared) && declared > maxBytes) return null;
  let text: string;
  try {
    text = await request.text();
  } catch {
    return null;
  }
  if (text.length > maxBytes) return null;
  try {
    const parsed: unknown = JSON.parse(text);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed))
      return null;
    return parsed as Record<string, unknown>;
  } catch {
    return null;
  }
}

export function badRequest(error = "Ghalat request."): Response {
  return Response.json({ ok: false, error }, { status: 400 });
}

/** Control characters hata kar saaf string, lambai ki hadd ke saath. */
export function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLen);
}
