import { NextResponse, type NextRequest } from "next/server";
import {
  detectLanguage,
  isLocale,
  isPublicLocaleRoute,
  languagePath,
  LANGUAGE_COOKIE,
  localeRoutes,
  splitLocale,
} from "@/lib/i18n/routing";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const explicit = splitLocale(pathname);
  const query = request.nextUrl.searchParams.get("lang");
  const bot = /bot|crawler|spider|slurp|facebookexternalhit/i.test(
    request.headers.get("user-agent") ?? "",
  );
  const locale =
    explicit.locale ??
    (isLocale(query) ? query : null) ??
    detectLanguage({
      saved: bot ? null : request.cookies.get(LANGUAGE_COOKIE)?.value,
      country: bot ? null : request.headers.get("x-vercel-ip-country"),
      acceptLanguage: bot ? "en" : request.headers.get("accept-language"),
    });
  const headers = new Headers(request.headers);
  headers.set("x-wings-locale", locale);
  headers.set("x-wings-path", explicit.pathname);
  headers.set("x-wings-localized", explicit.locale ? "1" : "0");
  if (
    explicit.locale &&
    localeRoutes.includes(explicit.pathname as (typeof localeRoutes)[number])
  ) {
    return NextResponse.next({ request: { headers } });
  }
  // Never redirect token links, APIs, auth, billing returns or unknown routes.
  if (!explicit.locale && isPublicLocaleRoute(pathname) && !bot) {
    const destination = request.nextUrl.clone();
    destination.pathname = languagePath(pathname, locale);
    const response = NextResponse.redirect(destination, 307);
    response.headers.set("Cache-Control", "private, no-store");
    response.headers.set(
      "Vary",
      "Cookie, Accept-Language, x-vercel-ip-country",
    );
    return response;
  }
  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: ["/((?!api|_next|\.well-known|.*\\.[^/]+$).*)"],
};
