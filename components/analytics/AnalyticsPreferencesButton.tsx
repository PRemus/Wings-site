"use client";

import { OPEN_PREFERENCES } from "@/lib/analytics-config";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import {
  consentSnapshot,
  parseCookieChoice,
  subscribeToConsent,
} from "@/lib/cookie-consent";
import { cookieCopy } from "@/lib/cookie-copy";
import { pageLanguage } from "@/lib/site-language";
import { META_PIXEL_ID } from "@/lib/meta-config";
import { GA_MEASUREMENT_ID } from "@/lib/analytics-config";

export default function AnalyticsPreferencesButton() {
  const pathname = usePathname();
  const raw = useSyncExternalStore(
    subscribeToConsent,
    consentSnapshot,
    () => undefined,
  );
  if (!META_PIXEL_ID && !GA_MEASUREMENT_ID) return null;
  if (
    /^\/(login|reset-password|confirm|trainer|billing|coaching|coach|api)(\/|$)/.test(
      pathname,
    )
  )
    return null;
  const language =
    parseCookieChoice(raw ?? null)?.language ??
    (typeof document === "undefined" ? "en" : pageLanguage());
  return (
    <button
      type="button"
      className="analytics-preferences-button"
      onClick={() => window.dispatchEvent(new Event(OPEN_PREFERENCES))}
    >
      {cookieCopy[language].settings}
    </button>
  );
}
