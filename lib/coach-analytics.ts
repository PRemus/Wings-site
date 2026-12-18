export const coachAnalyticsEnabled = process.env.NEXT_PUBLIC_COACH_ANALYTICS_ENABLED === "true";
export const campaignCode = /^w-[0-9a-f]{32}$/;
const sources = new Set(["instagram","tiktok","facebook","youtube","whatsapp","google","google_search","referral","other"]);
const mediums = new Set(["social","organic","referral","messaging","campaign"]);

export function coachMarketingParams(input: Record<string,string | string[] | undefined>) {
  const result = new URLSearchParams();
  if (input.from === "marketplace") result.set("from","marketplace");
  if (typeof input.utm_source === "string" && sources.has(input.utm_source.toLowerCase())) result.set("utm_source",input.utm_source.toLowerCase());
  if (typeof input.utm_medium === "string" && mediums.has(input.utm_medium.toLowerCase())) result.set("utm_medium",input.utm_medium.toLowerCase());
  if (typeof input.utm_campaign === "string" && campaignCode.test(input.utm_campaign)) result.set("utm_campaign",input.utm_campaign);
  return result;
}

export function coachTrafficSource(query: URLSearchParams, referrer: string, origin: string) {
  const utm = query.get("utm_source")?.toLowerCase() ?? "";
  if (sources.has(utm)) return utm === "google" ? "google_search" : utm;
  if (utm) return "other";
  if (!referrer) return "direct";
  try {
    const url = new URL(referrer);
    if (!["http:","https:"].includes(url.protocol)) return "unknown";
    if (url.origin === origin) return "unknown";
    const host = url.hostname;
    if (/(^|\.)instagram\.com$/.test(host)) return "instagram";
    if (/(^|\.)tiktok\.com$/.test(host)) return "tiktok";
    if (/(^|\.)(facebook\.com|fb\.com)$/.test(host)) return "facebook";
    if (/(^|\.)(youtube\.com|youtu\.be)$/.test(host)) return "youtube";
    if (/(^|\.)(wa\.me|whatsapp\.com)$/.test(host)) return "whatsapp";
    if (/(^|\.)google\.(com|[a-z]{2}|co\.[a-z]{2})$/.test(host)) return "google_search";
    return "referral";
  } catch { return "unknown"; }
}
