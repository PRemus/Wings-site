"use client";

import Script from "next/script";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import {
  consentSnapshot,
  hasMarketingConsent,
  subscribeToConsent,
} from "@/lib/cookie-consent";
import {
  canUseMeta,
  META_READY,
  metaBillingVerified,
  metaWasInitialized,
  prepareMeta,
  stopMeta,
  track,
  trackDownload,
  verifiedMetaSubscription,
} from "@/lib/metaPixel";
import { pageLanguage } from "@/lib/site-language";
import { completeSubscriptionEvent } from "@/lib/meta-checkout";
import { splitLocale } from "@/lib/i18n/routing";

function subscribe(listener: () => void) {
  window.addEventListener(META_READY, listener);
  return () => window.removeEventListener(META_READY, listener);
}

export default function MetaPixel() {
  const consent = useSyncExternalStore(
    subscribeToConsent,
    consentSnapshot,
    () => undefined,
  );
  const initialized = useSyncExternalStore(
    subscribe,
    metaWasInitialized,
    () => false,
  );
  const billingVerified = useSyncExternalStore(
    subscribe,
    metaBillingVerified,
    () => false,
  );
  const pathname = splitLocale(usePathname()).pathname;
  const search = useSearchParams().toString();
  const [ready, setReady] = useState(false);
  const lastRoute = useRef<string | null>(null);

  useEffect(() => {
    if (!prepareMeta()) {
      stopMeta(!hasMarketingConsent());
      lastRoute.current = null;
    }
  }, [consent, pathname, search, billingVerified]);

  useEffect(() => {
    if (!ready || !canUseMeta()) return;
    const key = window.location.pathname + window.location.search;
    if (lastRoute.current !== key) {
      const language = pageLanguage();
      track("PageView", { language });
      if (pathname === "/" || pathname === "/pricing")
        track("ViewContent", {
          language,
          content_name: pathname === "/" ? "Wings homepage" : "Wings pricing",
        });
      lastRoute.current = key;
    }
    const subscription = verifiedMetaSubscription();
    if (pathname === "/billing/success" && subscription)
      completeSubscriptionEvent(subscription);
  }, [consent, pathname, search, ready, billingVerified]);

  useEffect(() => {
    const click = (event: MouseEvent) => {
      if (event.button !== 0 || !(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>(
        "a[data-meta-download]",
      );
      const store = link?.dataset.metaDownload;
      if (store === "ios" || store === "android" || store === "options")
        trackDownload(store);
    };
    document.addEventListener("click", click, true);
    return () => document.removeEventListener("click", click, true);
  }, []);

  if (!initialized || !canUseMeta()) return null;
  return (
    <Script
      id="wings-meta-pixel"
      src="https://connect.facebook.net/en_US/fbevents.js"
      strategy="afterInteractive"
      onReady={() => setReady(true)}
    />
  );
}
