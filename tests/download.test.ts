import assert from "node:assert/strict";
import { test } from "node:test";
import { downloadCampaign, downloadPlayUrl, downloadStore, DOWNLOAD_IOS_URL, DOWNLOAD_ANDROID_URL } from "../lib/download.ts";
import { safeMetaUrl, metaLandingUrl } from "../lib/meta-config.ts";
import { safeAnalyticsLocation } from "../lib/analytics-config.ts";

const iphone = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 Version/18.5 Mobile/15E148 Safari/604.1";
const android = "Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 Chrome/131.0.0.0 Mobile Safari/537.36";

test("download detects iPhone, iPad and Android including Meta in-app user agents", () => {
  for (const suffix of ["", " [FBAN/FBIOS;FBAV/500.0.0.0.0]", " Instagram 360.0.0.0.0"])
    assert.equal(downloadStore({ userAgent: iphone + suffix }), "ios");
  assert.equal(downloadStore({ userAgent: iphone.replaceAll("iPhone", "iPad") }), "ios");
  assert.equal(downloadStore({ userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15) AppleWebKit/605.1.15 Version/18.5 Safari/605.1.15", platform: "MacIntel", maxTouchPoints: 5 }), "ios");
  for (const suffix of ["", " [FBAN/FB4A;FBAV/500.0.0.0.0]", " Instagram 360.0.0.0.0 Android"])
    assert.equal(downloadStore({ userAgent: android + suffix }), "android");
});

test("desktop, unknown devices and review crawlers do not automatically leave download", () => {
  for (const userAgent of ["", "unknown", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/131", "facebookexternalhit/1.1", android + " Googlebot", iphone + " meta-externalagent/1.1"])
    assert.equal(downloadStore({ userAgent }), null);
  assert.equal(downloadStore({ userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15)", platform: "MacIntel", maxTouchPoints: 0 }), null);
});

test("Google Play receives only UTM parameters inside a correctly encoded referrer", () => {
  const query = { utm_source: "facebook", utm_medium: "paid social", utm_campaign: "România & Italia + launch", utm_content: ["prima", "seconda"], utm_custom: "a=b&c", fbclid: "not-forwarded", email: "not-forwarded", referrer: "not-forwarded", next: "https://example.invalid", lang: "ro", ignored: undefined };
  const url = new URL(downloadPlayUrl(query));
  assert.equal(url.origin + url.pathname, "https://play.google.com/store/apps/details");
  assert.equal(url.searchParams.get("id"), "com.wings.flytoyourgoals");
  assert.deepEqual([...url.searchParams.keys()], ["id", "referrer"]);
  const referrer = new URLSearchParams(url.searchParams.get("referrer")!);
  assert.equal(referrer.get("utm_campaign"), query.utm_campaign);
  assert.equal(referrer.get("utm_custom"), "a=b&c");
  assert.deepEqual(referrer.getAll("utm_content"), ["prima", "seconda"]);
  assert.deepEqual([...referrer], [...downloadCampaign(query)]);
  assert.equal(referrer.has("fbclid"), false);
  assert.equal(referrer.has("email"), false);
});

test("plain download links have no extra parameters or tracking IDs", () => {
  assert.equal(downloadPlayUrl({}), DOWNLOAD_ANDROID_URL);
  assert.equal(downloadPlayUrl({ fbclid: "ignored" }), DOWNLOAD_ANDROID_URL);
  assert.equal(DOWNLOAD_IOS_URL, "https://apps.apple.com/app/id6763399605");
  assert.equal(new URL(DOWNLOAD_IOS_URL).search, "");
});

test("download is excluded from all existing advertising and analytics allowlists", () => {
  for (const prefix of ["", "/en", "/ro", "/it", "/de", "/fr", "/es"]) {
    const path = `${prefix}/download`;
    const origin = "https://www.wingsapp.fit";
    assert.equal(safeMetaUrl(origin + path, origin), false);
    assert.equal(metaLandingUrl(origin + path, origin), null);
    assert.equal(safeAnalyticsLocation(path), null);
  }
});
