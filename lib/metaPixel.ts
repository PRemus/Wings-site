import { PRO_MONTHLY_EUR } from "./plans.ts";
import { hasMarketingConsent } from "./cookie-consent.ts";
import {
  META_PIXEL_ID,
  metaLandingUrl,
  safeMetaReferrer,
  safeMetaUrl,
} from "./meta-config.ts";
import {
  pageLanguage,
  siteLanguages,
  type SiteLanguage,
} from "./site-language.ts";

export type MetaEvent =
  | "PageView"
  | "ViewContent"
  | "Lead"
  | "CompleteRegistration"
  | "Subscribe";
export type MetaParams = {
  store?: "ios" | "android";
  language?: SiteLanguage;
  content_name?:
    | "Wings homepage"
    | "Wings pricing"
    | "Wings waitlist"
    | "Wings app download"
    | "Wings subscription";
  source?: "store_button" | "download_cta";
  plan?: "starter" | "pro";
  value?: number;
  currency?: "EUR";
};
type Fbq = ((...args: unknown[]) => void) & {
  queue?: unknown[][];
  callMethod?: (...args: unknown[]) => void;
  push?: Fbq;
  loaded?: boolean;
  version?: string;
  disablePushState?: boolean;
};
type MetaWindow = Window & { fbq?: Fbq; _fbq?: Fbq };
let initialized = false;
let billingVerified = false;
let subscription: {
  eventId: string;
  plan: "starter" | "pro";
  value: number;
} | null = null;
export const META_READY = "wings:meta-ready";

export function canUseMeta() {
  try {
    return (
      !!META_PIXEL_ID &&
      typeof window !== "undefined" &&
      hasMarketingConsent() &&
      safeMetaUrl(
        window.location.href,
        window.location.origin,
        billingVerified,
      ) &&
      safeMetaReferrer(document.referrer)
    );
  } catch {
    return false;
  }
}

export function metaEventId() {
  try {
    return window.crypto.randomUUID();
  } catch {
    return undefined;
  }
}

export function sanitizeMetaParams(value: MetaParams): MetaParams {
  const result: MetaParams = {};
  if (value.store === "ios" || value.store === "android")
    result.store = value.store;
  if (siteLanguages.includes(value.language as SiteLanguage))
    result.language = value.language;
  if (
    [
      "Wings homepage",
      "Wings pricing",
      "Wings waitlist",
      "Wings app download",
      "Wings subscription",
    ].includes(value.content_name ?? "")
  )
    result.content_name = value.content_name;
  if (value.source === "store_button" || value.source === "download_cta")
    result.source = value.source;
  if (value.plan === "starter" || value.plan === "pro")
    result.plan = value.plan;
  if (
    typeof value.value === "number" &&
    Number.isFinite(value.value) &&
    value.value >= 0 &&
    value.value <= PRO_MONTHLY_EUR
  )
    result.value = value.value;
  if (value.currency === "EUR") result.currency = value.currency;
  return result;
}

function send(
  method: "trackSingle" | "trackSingleCustom",
  event: string,
  params: MetaParams,
  eventId = metaEventId(),
) {
  try {
    if (
      !canUseMeta() ||
      !initialized ||
      !eventId ||
      !/^[a-zA-Z0-9-]{10,80}$/.test(eventId)
    )
      return false;
    const fbq = (window as MetaWindow).fbq;
    if (typeof fbq !== "function") return false;
    fbq(method, META_PIXEL_ID, event, sanitizeMetaParams(params), {
      eventID: eventId,
    });
    return true;
  } catch {
    return false;
  }
}

export function track(
  event: MetaEvent,
  params: MetaParams = {},
  options?: { event_id?: string },
) {
  if (
    ![
      "PageView",
      "ViewContent",
      "Lead",
      "CompleteRegistration",
      "Subscribe",
    ].includes(event)
  )
    return false;
  return send("trackSingle", event, params, options?.event_id);
}

export function trackCustom(
  event: "DownloadIntent" | "WingsConversion",
  params: MetaParams = {},
  options?: { event_id?: string },
) {
  if (!["DownloadIntent", "WingsConversion"].includes(event)) return false;
  return send("trackSingleCustom", event, params, options?.event_id);
}

export function prepareMeta() {
  try {
    if (
      META_PIXEL_ID &&
      typeof window !== "undefined" &&
      hasMarketingConsent()
    ) {
      const clean = metaLandingUrl(
        window.location.href,
        window.location.origin,
      );
      if (clean && clean.href !== window.location.href)
        window.history.replaceState(
          window.history.state,
          "",
          clean.pathname + clean.search + clean.hash,
        );
    }
    if (!canUseMeta()) return false;
    const target = window as MetaWindow;
    if (!target.fbq) {
      const fbq: Fbq = (...args) => {
        if (fbq.callMethod) fbq.callMethod(...args);
        else fbq.queue?.push(args);
      };
      fbq.queue = [];
      fbq.push = fbq;
      fbq.loaded = true;
      fbq.version = "2.0";
      target.fbq = fbq;
      target._fbq = fbq;
    }
    target.fbq("consent", "grant");
    if (!initialized) {
      target.fbq("set", "autoConfig", false, META_PIXEL_ID);
      target.fbq.disablePushState = true;
      target.fbq("init", META_PIXEL_ID, {});
      initialized = true;
      window.dispatchEvent(new Event(META_READY));
    }
    return true;
  } catch {
    return false;
  }
}

export function stopMeta(clearCookies = false) {
  try {
    const fbq = (window as MetaWindow).fbq;
    if (fbq?.queue) fbq.queue.length = 0;
    fbq?.("consent", "revoke");
    if (clearCookies) {
      for (const name of ["_fbp", "_fbc"])
        for (const domain of [
          "",
          window.location.hostname,
          ...(window.location.hostname.endsWith("wingsapp.fit")
            ? ["wingsapp.fit"]
            : []),
        ])
          document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax${window.location.protocol === "https:" ? "; Secure" : ""}${domain ? `; Domain=${domain}` : ""}`;
      for (const key of ["wings-meta-checkout-v1", "wings-meta-events-v1"]) {
        window.sessionStorage.removeItem(key);
        window.localStorage.removeItem(key);
      }
      subscription = null;
      billingVerified = false;
    }
  } catch {
    /* Optional marketing must never break the site. */
  }
}

export function metaWasInitialized() {
  return initialized;
}
export function metaBillingVerified() {
  return billingVerified;
}
export function verifyMetaBilling(value: NonNullable<typeof subscription>) {
  billingVerified = true;
  subscription = value;
  window.dispatchEvent(new Event(META_READY));
}
export function verifiedMetaSubscription() {
  return subscription;
}

export function trackDownload(store: "ios" | "android" | "options") {
  return track("Lead", {
    ...(store !== "options" ? { store } : {}),
    source: store === "options" ? "download_cta" : "store_button",
    language: pageLanguage(),
    content_name: "Wings app download",
  });
}
