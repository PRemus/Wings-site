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
import {
  coachAnalyticsConsentCopy,
  coachAnalyticsConsentDescription,
  cookieCopy,
} from "@/lib/cookie-copy";
import { coachAnalyticsEnabled } from "@/lib/coach-analytics";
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
import { useLocale } from "@/components/i18n/LocaleProvider";
import { languagePath, splitLocale } from "@/lib/i18n/routing";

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
  const path = usePathname();
  const pathname = splitLocale(path).pathname;
  const { locale } = useLocale();
  const search = useSearchParams().toString();
  const raw = useSyncExternalStore(
    subscribeToConsent,
    consentSnapshot,
    () => undefined,
  );
  const choice = parseCookieChoice(raw ?? null);
  const [open, setOpen] = useState(false);
  const [customizing, setCustomizing] = useState(false);
  const [language, setLanguage] = useState<SiteLanguage>(locale);
  const [analytics, setAnalytics] = useState<boolean>();
  const [marketing, setMarketing] = useState<boolean>();
  const [coachAnalytics, setCoachAnalytics] = useState<boolean>();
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
      setCoachAnalytics(current?.coachAnalytics ?? false);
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
    if (open || customizing) region.current?.focus();
  }, [open, customizing]);
  useEffect(() => {
    if (!measurementId) return;
    const location = safeAnalyticsLocation(path, search, window.location.hash);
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
  }, [measurementId, pathname, path, search, raw]);

  function choose(
    analyticsChoice: boolean,
    marketingChoice: boolean,
    coachChoice: boolean,
  ) {
    const reload = metaWasInitialized() && !marketingChoice;
    const saved = saveCookieChoice(
      !!measurementId && analyticsChoice,
      !!pixelId && marketingChoice,
      language,
      coachAnalyticsEnabled ? coachChoice : choice?.coachAnalytics,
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
    setCustomizing(false);
    opener.current?.focus();
    // Drop the already-executed SDK after withdrawal. The saved denial prevents
    // reinjection; there is no reload loop and no pre-consent Meta request.
    if (reload) window.location.reload();
  }

  const publicPage =
    !/^\/(login|reset-password|confirm|trainer|billing|api|coach|coaching|delete-account)(\/|$)/.test(
      pathname,
    );
  const coachPage =
    coachAnalyticsEnabled &&
    /^\/(coaches(?:\/)?$|coach\/(?!preview(?:\/|$))[^/]+\/?$|coaching\/apply\/[^/]+\/?$)/.test(
      pathname,
    );
  const show =
    (coachPage || (publicPage && (measurementId || pixelId || open))) &&
    raw !== undefined &&
    (!choice || open || (coachPage && choice.coachAnalytics === undefined));
  const selectedAnalytics = analytics ?? choice?.analytics ?? false;
  const selectedMarketing = marketing ?? choice?.marketing ?? false;
  const selectedCoachAnalytics =
    coachAnalytics ?? choice?.coachAnalytics ?? false;
  if (pathname === "/download") return null;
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
          <p>
            {!measurementId && !pixelId
              ? coachAnalyticsConsentDescription[language]
              : t.description}
          </p>
          {pixelId && <p>{t.metaConsent}</p>}
          {(open || customizing) && (
            <div className="cookie-consent-categories">
              {measurementId && (
                <label>
                  <input
                    type="checkbox"
                    checked={selectedAnalytics}
                    onChange={(event) => setAnalytics(event.target.checked)}
                  />
                  {t.analytics}
                </label>
              )}
              {pixelId && (
                <label>
                  <input
                    type="checkbox"
                    checked={selectedMarketing}
                    onChange={(event) => setMarketing(event.target.checked)}
                  />
                  {t.marketing}
                </label>
              )}
              {coachAnalyticsEnabled && (
                <label>
                  <input
                    type="checkbox"
                    checked={selectedCoachAnalytics}
                    onChange={(event) =>
                      setCoachAnalytics(event.target.checked)
                    }
                  />
                  {coachAnalyticsConsentCopy[language]}
                </label>
              )}
            </div>
          )}
          <p>
            <Link
              href={languagePath(
                `/privacy-policy#meta-pixel-${language}`,
                language,
              )}
            >
              {t.privacy}
            </Link>{" "}
            ·{" "}
            <Link href={languagePath("/cookie-policy", language)}>
              {t.cookies}
            </Link>
          </p>
          {error && <p role="alert">{t.error}</p>}
          <div className="analytics-consent-actions">
            <button type="button" onClick={() => choose(false, false, false)}>
              {t.reject}
            </button>
            <button type="button" onClick={() => choose(true, true, true)}>
              {t.accept}
            </button>
          </div>
          {open || customizing ? (
            <button
              type="button"
              className="cookie-consent-save"
              onClick={() =>
                choose(
                  selectedAnalytics,
                  selectedMarketing,
                  selectedCoachAnalytics,
                )
              }
            >
              {t.save}
            </button>
          ) : (
            <button
              type="button"
              className="cookie-consent-save"
              aria-expanded={false}
              onClick={() => setCustomizing(true)}
            >
              {t.customize}
            </button>
          )}
        </section>
      )}
    </>
  );
}
