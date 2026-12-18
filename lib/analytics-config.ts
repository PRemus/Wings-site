import { publicPages, SITE_URL } from "./seo.ts";
import { splitLocale } from "./i18n/routing.ts";

export const CONSENT_KEY = "wings-analytics-consent-v1";
export const CONSENT_CHANGED = "wings:analytics-consent-changed";
export const OPEN_PREFERENCES = "wings:analytics-preferences";
export const CONSENT_MAX_AGE = 180 * 24 * 60 * 60 * 1000;
export type AnalyticsConsent = "granted" | "denied";

export function validMeasurementId(value: string | undefined) {
  return value && /^G-[A-Z0-9]+$/.test(value) ? value : null;
}

export const GA_MEASUREMENT_ID = validMeasurementId(
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID,
);

export function savedConsent(
  value: string | null,
  now = Date.now(),
): AnalyticsConsent | null {
  try {
    const record = JSON.parse(value ?? "null");
    if (
      (record?.choice === "granted" || record?.choice === "denied") &&
      typeof record.updatedAt === "number" &&
      record.updatedAt <= now &&
      now - record.updatedAt < CONSENT_MAX_AGE
    )
      return record.choice;
  } catch {
    /* Corrupt or blocked storage means no consent. */
  }
  return null;
}

export function analyticsPath(path: string) {
  path = splitLocale(path).pathname;
  return (
    publicPages.some((page) => page.path === path) &&
    path !== "/waitlist" &&
    path !== "/delete-account"
  );
}

export function safeAnalyticsLocation(path: string, search = "", hash = "") {
  if (!analyticsPath(path)) return null;
  const keys = new URLSearchParams(search).keys();
  for (const key of keys) {
    if (!/^utm_(source|medium|campaign|content|term|id)$/.test(key))
      return null;
  }
  if (hash && !/^#[a-z0-9-]+$/i.test(hash)) return null;
  // Never send query values, URL fragments, account identifiers or user input.
  return new URL(path, `${SITE_URL}/`).href;
}

export function safeReferrer(value: string, ownOrigin: string) {
  try {
    const url = new URL(value);
    if (!["https:", "http:"].includes(url.protocol)) return "";
    if (url.origin === ownOrigin || url.origin === SITE_URL)
      return analyticsPath(url.pathname) ? `${SITE_URL}${url.pathname}` : "";
    return url.origin;
  } catch {
    return "";
  }
}
