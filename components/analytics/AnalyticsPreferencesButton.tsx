"use client";

import { OPEN_PREFERENCES } from "@/lib/analytics-config";
import { usePathname } from "next/navigation";
import { cookieCopy } from "@/lib/cookie-copy";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { splitLocale } from "@/lib/i18n/routing";
import { META_PIXEL_ID } from "@/lib/meta-config";
import { GA_MEASUREMENT_ID } from "@/lib/analytics-config";

export default function AnalyticsPreferencesButton() {
  const pathname = splitLocale(usePathname()).pathname;
  const { locale: language } = useLocale();
  if (!META_PIXEL_ID && !GA_MEASUREMENT_ID) return null;
  if (
    /^\/(login|reset-password|confirm|trainer|billing|coaching|coach|api)(\/|$)/.test(
      pathname,
    )
  )
    return null;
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
