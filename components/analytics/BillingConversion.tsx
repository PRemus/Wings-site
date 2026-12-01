"use client";

import { useEffect, useSyncExternalStore } from "react";
import { consentSnapshot, subscribeToConsent } from "@/lib/cookie-consent";
import { verifyMetaCheckout } from "@/lib/meta-checkout";

export default function BillingConversion() {
  const consent = useSyncExternalStore(
    subscribeToConsent,
    consentSnapshot,
    () => undefined,
  );
  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 20_000);
    void verifyMetaCheckout(controller.signal);
    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [consent]);
  return null;
}
