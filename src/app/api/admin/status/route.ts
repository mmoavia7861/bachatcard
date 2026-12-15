import { adminConfigured, isAdminRequest } from "@/lib/admin-auth";
import { dbConfigured } from "@/lib/db";

/**
 * Admin panel ko batata hai ke server database configured hai ya nahi.
 * Koi secret nahi jata — sirf haan/naa. Static hosting par ye route
 * hoti hi nahi, panel purana draft/export tareeqa dikhata hai.
 */
export async function GET(request: Request) {
  return Response.json({
    ok: true,
    database: dbConfigured(),
    adminAuth: adminConfigured(),
    loggedIn: isAdminRequest(request),
  });
}
