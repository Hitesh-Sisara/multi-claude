import { NextResponse, type NextRequest } from "next/server";
import { site } from "./lib/site";

/**
 * Redirects the old domain. The site moved from seatbay.sisara.in to multi-claude.sisara.in; the
 * Worker answers on both custom domains (see wrangler.jsonc), and every request on the old one gets
 * a permanent redirect to the same path and query on the new one, so links and search results
 * carry over.
 *
 * This is Next.js middleware under its current file name: Next.js 16, and vinext with it, renamed
 * middleware.ts to proxy.ts (middleware.ts still works but logs a deprecation warning at build).
 */
export function proxy(request: NextRequest) {
  const urlHost = request.nextUrl.hostname.toLowerCase();
  const headerHost = (request.headers.get("host") ?? "").toLowerCase().replace(/:\d+$/, "");
  if (urlHost === site.legacyHost || headerHost === site.legacyHost) {
    const target = new URL(request.nextUrl.pathname + request.nextUrl.search, site.url);
    return NextResponse.redirect(target, 301);
  }
  return NextResponse.next();
}
