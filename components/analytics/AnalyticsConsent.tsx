"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import {
  CONSENT_CHANGED,
  CONSENT_KEY,
  OPEN_PREFERENCES,
  savedConsent,
  safeAnalyticsLocation,
  analyticsPath,
  type AnalyticsConsent as Consent,
} from "@/lib/analytics-config";
import {
  clearAnalyticsCookies,
  disableAnalytics,
  trackPublicPage,
} from "@/lib/ga4";

function readConsent() {
  try {
    return savedConsent(window.localStorage.getItem(CONSENT_KEY));
  } catch {
    return null;
  }
}

function subscribe(listener: () => void) {
  window.addEventListener("storage", listener);
  window.addEventListener(CONSENT_CHANGED, listener);
  return () => {
    window.removeEventListener("storage", listener);
    window.removeEventListener(CONSENT_CHANGED, listener);
  };
}

export default function AnalyticsConsent({
  measurementId,
}: {
  measurementId: string;
}) {
  const pathname = usePathname();
  const search = useSearchParams().toString();
  const consent = useSyncExternalStore(subscribe, readConsent, () => undefined);
  const [preferencesOpen, setPreferencesOpen] = useState(false);
  const [storageError, setStorageError] = useState(false);
  const region = useRef<HTMLElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const lastPage = useRef<string | null>(null);
  const allowedLocation = safeAnalyticsLocation(pathname, search);

  useEffect(() => {
    const open = () => {
      opener.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      setPreferencesOpen(true);
    };
    window.addEventListener(OPEN_PREFERENCES, open);
    return () => window.removeEventListener(OPEN_PREFERENCES, open);
  }, []);

  useEffect(() => {
    if (preferencesOpen) region.current?.focus();
  }, [preferencesOpen]);

  useEffect(() => {
    if (
      consent !== "granted" ||
      !allowedLocation ||
      !safeAnalyticsLocation(pathname, search, window.location.hash)
    ) {
      disableAnalytics(measurementId);
      lastPage.current = null;
      if (consent === "denied") clearAnalyticsCookies();
      return;
    }
    if (lastPage.current !== allowedLocation) {
      trackPublicPage(measurementId, pathname, allowedLocation);
      lastPage.current = allowedLocation;
    }
  }, [allowedLocation, consent, measurementId, pathname, search]);

  function choose(choice: Consent) {
    // Denial takes effect even if the browser refuses persistent storage.
    if (choice === "denied") {
      disableAnalytics(measurementId);
      clearAnalyticsCookies();
    }
    try {
      window.localStorage.setItem(
        CONSENT_KEY,
        JSON.stringify({ choice, updatedAt: Date.now() }),
      );
    } catch {
      disableAnalytics(measurementId);
      clearAnalyticsCookies();
      setStorageError(true);
      return;
    }
    setStorageError(false);
    setPreferencesOpen(false);
    opener.current?.focus();
    window.dispatchEvent(new Event(CONSENT_CHANGED));
  }

  if (
    !analyticsPath(pathname) ||
    consent === undefined ||
    (consent !== null && !preferencesOpen)
  )
    return null;
  return (
    <section
      ref={region}
      tabIndex={-1}
      className="analytics-consent"
      aria-labelledby="analytics-consent-title"
      onKeyDown={(event) => {
        if (event.key === "Escape" && preferencesOpen) {
          setPreferencesOpen(false);
          opener.current?.focus();
        }
      }}
    >
      <h2 id="analytics-consent-title">Your analytics choice</h2>
      <p>
        With your permission, we use Google Analytics to understand visits to
        public pages. Optional analytics stays off until you accept. You can
        change your choice in the footer.{" "}
        <Link href="/cookie-policy">Cookie Policy</Link> ·{" "}
        <Link href="/privacy-policy">Privacy Policy</Link>
      </p>
      {storageError && (
        <p role="alert">
          Your browser could not save this preference. Analytics remains off.
          Allow site storage to save your choice.
        </p>
      )}
      <div className="analytics-consent-actions">
        <button type="button" onClick={() => choose("denied")}>
          Reject analytics
        </button>
        <button type="button" onClick={() => choose("granted")}>
          Accept analytics
        </button>
      </div>
    </section>
  );
}
