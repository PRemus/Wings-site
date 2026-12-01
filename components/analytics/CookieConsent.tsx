"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import {
  OPEN_PREFERENCES,
  safeAnalyticsLocation,
} from "@/lib/analytics-config";
import {
  consentSnapshot,
  COOKIE_CONSENT_KEY,
  hasAnalyticsConsent,
  hasMarketingConsent,
  parseCookieChoice,
  saveCookieChoice,
  subscribeToConsent,
} from "@/lib/cookie-consent";
import { cookieCopy } from "@/lib/cookie-copy";
import {
  siteLanguage,
  siteLanguages,
  type SiteLanguage,
} from "@/lib/site-language";
import {
  clearAnalyticsCookies,
  disableAnalytics,
  trackPublicPage,
} from "@/lib/ga4";
import { metaWasInitialized, stopMeta } from "@/lib/metaPixel";
import MetaPixel from "./MetaPixel";

const languageNames = {
  en: "English",
  ro: "Română",
  it: "Italiano",
  de: "Deutsch",
  fr: "Français",
  es: "Español",
};

export default function CookieConsent({
  measurementId,
  pixelId,
}: {
  measurementId: string | null;
  pixelId: string | null;
}) {
  const pathname = usePathname();
  const search = useSearchParams().toString();
  const raw = useSyncExternalStore(
    subscribeToConsent,
    consentSnapshot,
    () => undefined,
  );
  const choice = parseCookieChoice(raw ?? null);
  const [open, setOpen] = useState(false);
  const [language, setLanguage] = useState<SiteLanguage>(() =>
    typeof window === "undefined"
      ? "en"
      : siteLanguage(
          new URLSearchParams(window.location.search).get("lang") ||
            parseCookieChoice(consentSnapshot())?.language ||
            navigator.language,
        ),
  );
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [error, setError] = useState(false);
  const region = useRef<HTMLElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const lastPage = useRef<string | null>(null);
  const t = cookieCopy[language];

  useEffect(() => {
    const show = () => {
      opener.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      const current = parseCookieChoice(consentSnapshot());
      setAnalytics(current?.analytics ?? false);
      setMarketing(current?.marketing ?? false);
      setOpen(true);
    };
    const syncWithdrawal = (event: StorageEvent) => {
      if (
        (event.key === COOKIE_CONSENT_KEY || event.key === null) &&
        metaWasInitialized() &&
        !hasMarketingConsent()
      ) {
        stopMeta(true);
        window.location.reload();
      }
    };
    window.addEventListener(OPEN_PREFERENCES, show);
    window.addEventListener("storage", syncWithdrawal);
    return () => {
      window.removeEventListener(OPEN_PREFERENCES, show);
      window.removeEventListener("storage", syncWithdrawal);
    };
  }, []);
  useEffect(() => {
    if (open) region.current?.focus();
  }, [open]);
  useEffect(() => {
    if (!measurementId) return;
    const location = safeAnalyticsLocation(
      pathname,
      search,
      window.location.hash,
    );
    if (!hasAnalyticsConsent() || !location) {
      disableAnalytics(measurementId);
      lastPage.current = null;
      if (!hasAnalyticsConsent()) clearAnalyticsCookies();
      return;
    }
    if (lastPage.current !== location) {
      trackPublicPage(measurementId, pathname, location);
      lastPage.current = location;
    }
  }, [measurementId, pathname, search, raw]);

  function choose(analyticsChoice: boolean, marketingChoice: boolean) {
    const reload = metaWasInitialized() && !marketingChoice;
    const saved = saveCookieChoice(
      !!measurementId && analyticsChoice,
      !!pixelId && marketingChoice,
      language,
    );
    if (!saved || !marketingChoice) stopMeta(true);
    if (measurementId && (!saved || !analyticsChoice)) {
      disableAnalytics(measurementId);
      clearAnalyticsCookies();
    }
    setError(!saved);
    if (!saved) {
      setOpen(true);
      return;
    }
    setOpen(false);
    opener.current?.focus();
    // Drop the already-executed SDK after withdrawal. The saved denial prevents
    // reinjection; there is no reload loop and no pre-consent Meta request.
    if (reload) window.location.reload();
  }

  const publicPage =
    !/^\/(login|reset-password|confirm|trainer|billing|api|coach|coaching|delete-account)(\/|$)/.test(
      pathname,
    );
  const show = publicPage && raw !== undefined && (!choice || open);
  return (
    <>
      {pixelId && <MetaPixel />}
      {show && (
        <section
          ref={region}
          tabIndex={-1}
          className="analytics-consent"
          lang={language}
          aria-labelledby="analytics-consent-title"
          onKeyDown={(event) => {
            if (event.key === "Escape" && open && choice) {
              setOpen(false);
              opener.current?.focus();
            }
          }}
        >
          <div className="cookie-consent-heading">
            <h2 id="analytics-consent-title">{t.title}</h2>
            <label>
              <span className="sr-only">{t.language}</span>
              <select
                value={language}
                onChange={(event) =>
                  setLanguage(siteLanguage(event.target.value))
                }
                aria-label={t.language}
              >
                {siteLanguages.map((code) => (
                  <option key={code} value={code}>
                    {languageNames[code]}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <p>{t.description}</p>
          <div className="cookie-consent-categories">
            {measurementId && (
              <label>
                <input
                  type="checkbox"
                  checked={analytics}
                  onChange={(event) => setAnalytics(event.target.checked)}
                />
                {t.analytics}
              </label>
            )}
            {pixelId && (
              <label>
                <input
                  type="checkbox"
                  checked={marketing}
                  onChange={(event) => setMarketing(event.target.checked)}
                />
                {t.marketing}
              </label>
            )}
          </div>
          <p>
            <Link href={`/privacy-policy#meta-pixel-${language}`}>
              {t.privacy}
            </Link>{" "}
            · <Link href="/cookie-policy">{t.cookies}</Link>
          </p>
          {error && <p role="alert">{t.error}</p>}
          <div className="analytics-consent-actions">
            <button type="button" onClick={() => choose(false, false)}>
              {t.reject}
            </button>
            <button type="button" onClick={() => choose(true, true)}>
              {t.accept}
            </button>
          </div>
          <button
            type="button"
            className="cookie-consent-save"
            onClick={() => choose(analytics, marketing)}
          >
            {t.save}
          </button>
        </section>
      )}
    </>
  );
}
