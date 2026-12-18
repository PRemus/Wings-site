import {
  CONSENT_KEY as LEGACY_KEY,
  CONSENT_MAX_AGE,
  CONSENT_CHANGED,
} from "./analytics-config.ts";
import { siteLanguage, type SiteLanguage } from "./site-language.ts";

export { CONSENT_CHANGED, CONSENT_MAX_AGE };
export const COOKIE_CONSENT_KEY = "wings-cookie-consent-v2";
export type CookieChoice = {
  version: 2;
  analytics: boolean;
  marketing: boolean;
  coachAnalytics?: boolean;
  updatedAt: number;
  language: SiteLanguage;
};
let volatileChoice: string | null = null;

export function parseCookieChoice(
  raw: string | null,
  now = Date.now(),
): CookieChoice | null {
  try {
    const value = JSON.parse(raw ?? "null");
    if (
      value?.version !== 2 ||
      typeof value.analytics !== "boolean" ||
      typeof value.marketing !== "boolean" ||
      !Number.isFinite(value.updatedAt) ||
      value.updatedAt > now ||
      now - value.updatedAt >= CONSENT_MAX_AGE
    )
      return null;
    return {
      version: 2,
      analytics: value.analytics,
      marketing: value.marketing,
      coachAnalytics: typeof value.coachAnalytics === "boolean" ? value.coachAnalytics : undefined,
      updatedAt: value.updatedAt,
      language: siteLanguage(value.language),
    };
  } catch {
    return null;
  }
}

export function consentSnapshot(): string | null {
  if (typeof window === "undefined") return null;
  if (volatileChoice !== null) return volatileChoice;
  try {
    return window.localStorage.getItem(COOKIE_CONSENT_KEY);
  } catch {
    return null;
  }
}

export function hasMarketingConsent() {
  return parseCookieChoice(consentSnapshot())?.marketing === true;
}

export function hasAnalyticsConsent() {
  return parseCookieChoice(consentSnapshot())?.analytics === true;
}
export function hasCoachAnalyticsConsent() {
  return parseCookieChoice(consentSnapshot())?.coachAnalytics === true;
}

export function saveCookieChoice(
  analytics: boolean,
  marketing: boolean,
  language: SiteLanguage,
  coachAnalytics?: boolean,
) {
  const raw = JSON.stringify({
    version: 2,
    analytics,
    marketing,
    coachAnalytics,
    language,
    updatedAt: Date.now(),
  } satisfies CookieChoice);
  try {
    window.localStorage.setItem(COOKIE_CONSENT_KEY, raw);
    window.localStorage.removeItem(LEGACY_KEY);
    volatileChoice = null;
    window.dispatchEvent(new Event(CONSENT_CHANGED));
    return true;
  } catch {
    // A failed acceptance never enables tracking; a withdrawal still stops it.
    volatileChoice = JSON.stringify({
      version: 2,
      analytics: false,
      marketing: false,
      language,
      updatedAt: Date.now(),
    });
    window.dispatchEvent(new Event(CONSENT_CHANGED));
    return false;
  }
}

export function subscribeToConsent(listener: () => void) {
  const changed = () => {
    volatileChoice = null;
    listener();
  };
  window.addEventListener("storage", changed);
  window.addEventListener(CONSENT_CHANGED, listener);
  return () => {
    window.removeEventListener("storage", changed);
    window.removeEventListener(CONSENT_CHANGED, listener);
  };
}
