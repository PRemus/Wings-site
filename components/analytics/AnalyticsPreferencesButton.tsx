"use client";

import { OPEN_PREFERENCES, analyticsPath } from "@/lib/analytics-config";
import { usePathname } from "next/navigation";

export default function AnalyticsPreferencesButton() {
  const pathname = usePathname();
  if (!analyticsPath(pathname)) return null;
  return (
    <button
      type="button"
      className="analytics-preferences-button"
      onClick={() => window.dispatchEvent(new Event(OPEN_PREFERENCES))}
    >
      Analytics preferences
    </button>
  );
}
