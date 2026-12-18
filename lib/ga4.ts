import { safeReferrer } from "./analytics-config";
import { publicPages } from "./seo";
import { splitLocale } from "./i18n/routing";

type AnalyticsWindow = Window & {
  dataLayer?: unknown[][];
  gtag?: (...args: unknown[]) => void;
};

const denied = {
  analytics_storage: "denied",
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
};

export function disableAnalytics(id: string) {
  const target = window as AnalyticsWindow;
  (target as unknown as Record<string, unknown>)[`ga-disable-${id}`] = true;
  target.gtag?.("consent", "update", denied);
}

export function clearAnalyticsCookies() {
  const hostname = window.location.hostname;
  const domains = ["", hostname];
  if (hostname === "www.wingsapp.fit" || hostname === "wingsapp.fit")
    domains.push("wingsapp.fit");
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.trim().split("=")[0];
    if (name !== "_ga" && !name.startsWith("_ga_")) continue;
    for (const domain of domains)
      document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax${window.location.protocol === "https:" ? "; Secure" : ""}${domain ? `; Domain=${domain}` : ""}`;
  }
}

export function trackPublicPage(id: string, path: string, location: string) {
  const target = window as AnalyticsWindow;
  (target as unknown as Record<string, unknown>)[`ga-disable-${id}`] = false;
  target.dataLayer ??= [];
  target.gtag ??= (...args: unknown[]) => {
    target.dataLayer!.push(args);
  };
  const referrer = safeReferrer(document.referrer, window.location.origin);
  const title =
    publicPages.find((page) => page.path === splitLocale(path).pathname)?.title ?? "Wings";
  if (!document.getElementById("wings-ga4")) {
    target.gtag("consent", "default", denied);
    target.gtag("consent", "update", {
      ...denied,
      analytics_storage: "granted",
    });
    target.gtag("js", new Date());
    target.gtag("config", id, {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      ads_data_redaction: true,
      url_passthrough: false,
      cookie_expires: 15552000,
      cookie_update: false,
      page_location: location,
      page_referrer: referrer,
      page_title: title,
    });
    const script = document.createElement("script");
    script.id = "wings-ga4";
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
    document.head.appendChild(script);
  } else {
    target.gtag("consent", "update", {
      ...denied,
      analytics_storage: "granted",
    });
  }
  target.gtag("set", {
    page_location: location,
    page_referrer: referrer,
    page_title: title,
  });
  target.gtag("event", "page_view", {
    send_to: id,
    page_location: location,
    page_referrer: referrer,
    page_title: title,
  });
}
