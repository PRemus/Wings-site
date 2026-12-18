import { siteLanguages } from "./site-language.ts";
import { splitLocale } from "./i18n/routing.ts";

export function validPixelId(value?: string) {
  return value && /^\d{10,20}$/.test(value) ? value : null;
}
export const META_PIXEL_ID = validPixelId(
  process.env.NEXT_PUBLIC_META_PIXEL_ID,
);
const publicPaths = new Set([
  "/",
  "/pricing",
  "/support",
  "/waitlist",
  "/privacy-policy",
  "/terms-of-service",
  "/cookie-policy",
]);

export function metaLandingUrl(value: string, origin: string) {
  try {
    const url = new URL(value, origin);
    if (url.origin !== origin || !publicPaths.has(splitLocale(url.pathname).pathname)) return null;
    for (const key of url.searchParams.keys())
      if (
        key !== "fbclid" &&
        key !== "lang" &&
        !/^utm_(source|medium|campaign|content|term|id)$/.test(key)
      )
        return null;
    for (const key of [...url.searchParams.keys()])
      if (key.startsWith("utm_")) url.searchParams.delete(key);
    return safeMetaUrl(url.href, origin) ? url : null;
  } catch {
    return null;
  }
}

export function safeMetaUrl(
  value: string,
  origin: string,
  billingVerified = false,
) {
  try {
    const url = new URL(value, origin);
    if (
      url.origin !== origin ||
      url.username ||
      url.password ||
      (!publicPaths.has(splitLocale(url.pathname).pathname) &&
        !(billingVerified && splitLocale(url.pathname).pathname === "/billing/success"))
    )
      return false;
    if (url.hash && !/^#[a-z0-9-]+$/i.test(url.hash)) return false;
    for (const [key, val] of url.searchParams) {
      if (
        key === "lang" &&
        siteLanguages.includes(val as (typeof siteLanguages)[number])
      )
        continue;
      if (key === "fbclid" && /^[A-Za-z0-9._~-]{1,500}$/.test(val)) continue;
      if (
        /^utm_(source|medium|campaign|content|term|id)$/.test(key) &&
        /^[A-Za-z0-9._~-]{1,256}$/.test(val) &&
        !/^\d{7,15}$/.test(val)
      )
        continue;
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

export function safeMetaReferrer(value: string) {
  if (!value) return true;
  try {
    const url = new URL(value);
    return (
      ["http:", "https:"].includes(url.protocol) &&
      !url.username &&
      !url.password &&
      !url.search &&
      !url.hash &&
      !/\/(login|trainer|billing|api|reset-password|confirm|coaching|coach|delete-account)(\/|$)/.test(
        splitLocale(url.pathname).pathname,
      )
    );
  } catch {
    return false;
  }
}
