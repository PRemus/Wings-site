export const DOWNLOAD_URL = "https://www.wingsapp.fit/download";
export const DOWNLOAD_IOS_URL = "https://apps.apple.com/app/id6763399605";
export const DOWNLOAD_ANDROID_URL =
  "https://play.google.com/store/apps/details?id=com.wings.flytoyourgoals";

export type DownloadQuery = Record<string, string | string[] | undefined>;

export function downloadCampaign(query: DownloadQuery) {
  const campaign = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (!/^utm_/i.test(key) || value === undefined) continue;
    for (const item of Array.isArray(value) ? value : [value])
      campaign.append(key, item);
  }
  return campaign;
}

export function downloadPlayUrl(query: DownloadQuery) {
  const url = new URL(DOWNLOAD_ANDROID_URL);
  const campaign = downloadCampaign(query).toString();
  if (campaign) url.searchParams.set("referrer", campaign);
  return url.href;
}

export function downloadStore(device: {
  userAgent: string;
  platform?: string;
  maxTouchPoints?: number;
}): "ios" | "android" | null {
  const { userAgent, platform, maxTouchPoints = 0 } = device;
  if (/bot|crawler|spider|facebookexternalhit|facebot|meta-external/i.test(userAgent))
    return null;
  if (
    /iPhone|iPad|iPod/i.test(userAgent) ||
    ((platform === "MacIntel" || /Macintosh/i.test(userAgent)) && maxTouchPoints > 1)
  ) return "ios";
  return /Android/i.test(userAgent) ? "android" : null;
}
