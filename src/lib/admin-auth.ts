/**
 * Admin server auth — sirf tab jab DATABASE_URL + ADMIN_PASSWORD_HASH
 * env set hon (Cloudflare/paid hosting). Static hosting par admin
 * panel ka local password lock waisa hi chalta hai, ye code wahan
 * kabhi run nahi hota (API routes static export mein hoti hi nahi).
 *
 * ADMIN_PASSWORD_HASH format: pbkdf2$iterations$salt_b64$hash_b64
 * Banayein:  node scripts/hash-admin-password.mjs
 * Session cookie HMAC-signed hai; secret ADMIN_SESSION_SECRET env se,
 * warna password hash khud key banta hai (hash badla to puranay
 * session khud khatam).
 */
import { createHmac, pbkdf2Sync, timingSafeEqual } from "node:crypto";

export const ADMIN_COOKIE = "bc_admin";
const SESSION_MS = 2 * 60 * 60 * 1000; // 2 ghantay

export function adminConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL && process.env.ADMIN_PASSWORD_HASH);
}

function sessionSecret(): string {
  return process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_PASSWORD_HASH || "";
}

/** Password ADMIN_PASSWORD_HASH se milay to true. */
export function verifyAdminPassword(password: string): boolean {
  const stored = process.env.ADMIN_PASSWORD_HASH ?? "";
  const parts = stored.split("$");
  if (parts.length !== 4 || parts[0] !== "pbkdf2") return false;
  const iterations = Number(parts[1]);
  if (!Number.isInteger(iterations) || iterations < 100_000) return false;
  const salt = Buffer.from(parts[2], "base64");
  const expected = Buffer.from(parts[3], "base64");
  if (!salt.length || !expected.length) return false;
  const actual = pbkdf2Sync(password, salt, iterations, expected.length, "sha256");
  return timingSafeEqual(actual, expected);
}

/** Signed session cookie value: "<expiry_ms>.<hmac_hex>" */
export function makeSessionCookie(): string {
  const expiry = String(Date.now() + SESSION_MS);
  const sig = createHmac("sha256", sessionSecret()).update(expiry).digest("hex");
  return `${expiry}.${sig}`;
}

export function verifySessionCookie(value: string | undefined): boolean {
  if (!value || !sessionSecret()) return false;
  const [expiry, sig] = value.split(".");
  if (!expiry || !sig || Number(expiry) < Date.now()) return false;
  const expected = createHmac("sha256", sessionSecret()).update(expiry).digest("hex");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function sessionCookieHeader(value: string): string {
  return [
    `${ADMIN_COOKIE}=${value}`,
    "Path=/",
    "HttpOnly",
    "Secure",
    "SameSite=Strict",
    `Max-Age=${Math.floor(SESSION_MS / 1000)}`,
  ].join("; ");
}

export function readCookie(request: Request, name: string): string | undefined {
  const header = request.headers.get("cookie") ?? "";
  for (const part of header.split(";")) {
    const [k, ...rest] = part.trim().split("=");
    if (k === name) return rest.join("=");
  }
  return undefined;
}

/** Request ke paas valid admin session hai ya nahi. */
export function isAdminRequest(request: Request): boolean {
  return adminConfigured() && verifySessionCookie(readCookie(request, ADMIN_COOKIE));
}
