import { NextResponse, type NextRequest } from "next/server";

const MUTATING_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);
/** Максимален размер на JSON тяло за API заявки (2 MB) — пази паметта от огромни злонамерени заявки. */
const MAX_JSON_BODY_BYTES = 2 * 1024 * 1024;

/** Маршрути в /api, които управляват собствения си Cache-Control (снимки и календарни фийдове). */
function hasCustomCachePolicy(pathname: string): boolean {
  return (
    pathname.startsWith("/api/calendar/") ||
    /^\/api\/showcase\/[^/]+\/images\/[^/]+$/.test(pathname)
  );
}

/**
 * Мрежова граница за Next.js 16 (src/proxy.ts), приложена само към /api/*:
 * 1. CSRF / Origin защита за всички променящи заявки (POST, PUT, PATCH, DELETE) —
 *    блокира cross-site заявки още преди да стигнат до route handler или базата.
 * 2. Задължителен `Cache-Control: no-store, private` за частните API отговори,
 *    за да не се кешират лични данни на учители в прокси или браузър.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (MUTATING_METHODS.has(request.method)) {
    const fetchSite = request.headers.get("sec-fetch-site")?.toLowerCase();
    if (fetchSite === "cross-site") {
      return NextResponse.json(
        { error: "Заявката е блокирана от защитата срещу чужд източник (CSRF)." },
        { status: 403, headers: { "Cache-Control": "no-store" } },
      );
    }

    const origin = request.headers.get("origin");
    if (origin) {
      const expectedHost = (
        request.headers.get("x-forwarded-host") ||
        request.headers.get("host") ||
        request.nextUrl.host
      )
        .split(",")[0]!
        .trim()
        .toLowerCase();

      try {
        const originHost = new URL(origin).host.toLowerCase();
        if (expectedHost && originHost !== expectedHost) {
          return NextResponse.json(
            { error: "Неразрешен източник на заявката." },
            { status: 403, headers: { "Cache-Control": "no-store" } },
          );
        }
      } catch {
        return NextResponse.json(
          { error: "Невалиден Origin хедър." },
          { status: 403, headers: { "Cache-Control": "no-store" } },
        );
      }
    }

    const contentType = request.headers.get("content-type")?.toLowerCase() ?? "";
    const contentLength = Number(request.headers.get("content-length") ?? "0");
    if (contentType.includes("application/json") && Number.isFinite(contentLength) && contentLength > MAX_JSON_BODY_BYTES) {
      return NextResponse.json(
        { error: "Заявката е твърде голяма." },
        { status: 413, headers: { "Cache-Control": "no-store" } },
      );
    }
  }

  const response = NextResponse.next();
  if (!hasCustomCachePolicy(pathname)) {
    response.headers.set("Cache-Control", "no-store, private");
    response.headers.set("Vary", "Cookie");
  }
  return response;
}

export const config = {
  matcher: ["/api/:path*"],
};
