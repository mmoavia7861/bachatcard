import {
  adminConfigured,
  makeSessionCookie,
  sessionCookieHeader,
  verifyAdminPassword,
} from "@/lib/admin-auth";
import { badRequest, cleanText, rateLimit, readJsonBody, tooManyRequests } from "@/lib/api-guard";

/** Server admin login — password ADMIN_PASSWORD_HASH env se milta hai. */
export async function POST(request: Request) {
  if (!adminConfigured()) {
    return Response.json(
      { ok: false, error: "Server admin is not configured yet." },
      { status: 503 }
    );
  }
  // Brute-force rok: 10 minute mein 5 koshishein per IP.
  if (!rateLimit(request, "admin-login", 5)) return tooManyRequests();
  const body = await readJsonBody(request);
  if (!body) return badRequest();
  const password = cleanText(body.password, 200);
  if (!password || !verifyAdminPassword(password)) {
    return Response.json(
      { ok: false, error: "Incorrect password." },
      { status: 401 }
    );
  }
  return Response.json(
    { ok: true },
    { headers: { "Set-Cookie": sessionCookieHeader(makeSessionCookie()) } }
  );
}
