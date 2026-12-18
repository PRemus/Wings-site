import { siteLanguages, type SiteLanguage } from "../site-language.ts";

export const LANGUAGE_COOKIE = "wings-language";
export const LANGUAGE_MAX_AGE = 365 * 24 * 60 * 60;
export const localeRoutes = [
  "/",
  "/pricing",
  "/support",
  "/waitlist",
  "/privacy-policy",
  "/terms-of-service",
  "/cookie-policy",
  "/delete-account",
  "/login",
  "/reset-password",
  "/confirm",
  "/trainer/billing",
  "/billing/success",
  "/billing/cancel",
  "/trainer/connect/return",
  "/trainer/connect/refresh",
] as const;
const publicRoutes = new Set<string>(localeRoutes.slice(0, 8));

export function isLocale(value?: string | null): value is SiteLanguage {
  return siteLanguages.includes(value as SiteLanguage);
}
export function splitLocale(path: string) {
  const first = path.split("/")[1];
  const locale = isLocale(first) ? first : null;
  const pathname = locale ? path.slice(first.length + 1) || "/" : path;
  return {
    locale,
    pathname: pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname,
  };
}
export function languagePath(href: string, locale: SiteLanguage) {
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  const match = href.match(/^([^?#]*)(.*)$/);
  if (!match) return href;
  const { pathname } = splitLocale(match[1]);
  if (pathname === "/coaches") {
    const url = new URL(href, "https://www.wingsapp.fit");
    url.searchParams.set("lang", locale);
    return url.pathname + url.search + url.hash;
  }
  if (!localeRoutes.includes(pathname as (typeof localeRoutes)[number]))
    return href;
  return `/${locale}${pathname === "/" ? "" : pathname}${match[2]}`;
}
export function isPublicLocaleRoute(path: string) {
  return publicRoutes.has(splitLocale(path).pathname);
}
export function browserLanguage(header: string | null): SiteLanguage | null {
  const options = (header ?? "")
    .split(",")
    .map((part, index) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.find((p) => p.trim().startsWith("q="));
      return {
        language: tag.toLowerCase().split("-")[0],
        quality: q ? Number(q.trim().slice(2)) : 1,
        index,
      };
    })
    .filter(
      (p) => Number.isFinite(p.quality) && p.quality > 0 && p.quality <= 1,
    )
    .sort((a, b) => b.quality - a.quality || a.index - b.index);
  return (
    (options.find((p) => isLocale(p.language))?.language as
      | SiteLanguage
      | undefined) ?? null
  );
}
export function detectLanguage({
  saved,
  country,
  acceptLanguage,
}: {
  saved?: string | null;
  country?: string | null;
  acceptLanguage?: string | null;
}): SiteLanguage {
  if (isLocale(saved)) return saved;
  const countries: Record<string, SiteLanguage> = {
    RO: "ro",
    MD: "ro",
    IT: "it",
    SM: "it",
    VA: "it",
    DE: "de",
    AT: "de",
    LI: "de",
    FR: "fr",
    MC: "fr",
    ES: "es",
    AR: "es",
    MX: "es",
    CO: "es",
    CL: "es",
    PE: "es",
    GB: "en",
    US: "en",
    AU: "en",
    NZ: "en",
    IE: "en",
  };
  return (
    countries[country?.toUpperCase() ?? ""] ??
    browserLanguage(acceptLanguage ?? null) ??
    "en"
  );
}

export type Dictionary = Record<string, string>;
export function copyKey(value: string) {
  return value.replace(/\s+/g, " ").trim();
}
export function translateText(value: string, dictionary: Dictionary) {
  const translated = dictionary[copyKey(value)];
  if (!translated) return value;
  return (
    (value.match(/^\s*/)?.[0] ?? "") +
    translated +
    (value.match(/\s*$/)?.[0] ?? "")
  );
}
