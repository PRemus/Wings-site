import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { DOWNLOAD_IOS_URL, downloadPlayUrl } from "../lib/download.ts";
const { chromium } = createRequire(import.meta.url)("playwright");
const base = process.env.PREVIEW_URL || "http://localhost:3000";
const out = path.join(process.env.TEMP || "/tmp", "wings-download");
fs.mkdirSync(out, { recursive: true });
const iphone = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 Version/18.5 Mobile/15E148 Safari/604.1";
const android = "Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 Chrome/131.0.0.0 Mobile Safari/537.36";
const query = { utm_source: "facebook", utm_campaign: "Romania & Italia", utm_medium: "paid_social" };
const search = new URLSearchParams({ ...query, fbclid: "ignored" }).toString();
const cases = [
  { name: "iPhone Safari UA", ua: iphone, store: "ios" },
  { name: "iPhone Facebook UA", ua: iphone + " [FBAN/FBIOS;FBAV/500.0.0.0.0]", store: "ios" },
  { name: "iPhone Instagram UA", ua: iphone + " Instagram 360.0.0.0.0", store: "ios" },
  { name: "iPad Safari UA", ua: iphone.replaceAll("iPhone", "iPad"), store: "ios" },
  { name: "iPad desktop UA", ua: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15) AppleWebKit/605.1.15 Version/18.5 Safari/605.1.15", platform: "MacIntel", touch: 5, store: "ios" },
  { name: "Android Chrome UA", ua: android, store: "android" },
  { name: "Android Facebook UA", ua: android + " [FBAN/FB4A;FBAV/500.0.0.0.0]", store: "android" },
  { name: "Android Instagram UA", ua: android + " Instagram 360.0.0.0.0 Android", store: "android" },
  { name: "Desktop Chrome UA", ua: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36", store: null },
  { name: "Unknown UA", ua: "UnknownDevice/1.0", store: null },
  { name: "Facebook reviewer", ua: "facebookexternalhit/1.1", store: null },
];
const browser = await chromium.launch({ channel: "msedge", headless: true });
const results = [];
async function setup(options = {}) {
  const context = await browser.newContext({ locale: "ro-RO", reducedMotion: "reduce", ...options });
  const stores = [], tracking = [], errors = [];
  await context.route(/^https:\/\/(apps\.apple\.com|play\.google\.com)\//, (route) => {
    stores.push(route.request().url());
    return route.fulfill({ contentType: "text/html", body: "<title>Store test fixture</title><p>Store destination reached</p>" });
  });
  await context.route(/facebook\.com|facebook\.net|fbcdn\.net|google-analytics|googletagmanager|\/api\/coach-analytics/, (route) => {
    tracking.push(route.request().url());
    return route.abort();
  });
  const page = await context.newPage();
  page.on("pageerror", (error) => errors.push(error.message));
  return { context, page, stores, tracking, errors };
}
try {
  for (const fixture of cases) {
    const { context, page, stores, tracking, errors } = await setup({ userAgent: fixture.ua });
    if (fixture.platform) await context.addInitScript(({ platform, touch }) => {
      Object.defineProperty(navigator, "platform", { get: () => platform });
      Object.defineProperty(navigator, "maxTouchPoints", { get: () => touch });
    }, fixture);
    const response = await context.request.get(`${base}/download?${search}`);
    assert.equal(response.status(), 200, fixture.name);
    const html = await response.text();
    assert.match(html, /<h1>Wings<\/h1>/);
    assert.match(html, /\/download\/qr.png/);
    assert.match(html, /<html[^>]+lang="(en|ro|it|de|fr|es)"/);
    assert.doesNotMatch(html, /id="wings-meta-pixel"|id="analytics-consent-title"/);
    await page.goto(`${base}/download?${search}`, { waitUntil: "domcontentloaded" });
    if (fixture.store) {
      await page.waitForURL(fixture.store === "ios" ? "https://apps.apple.com/**" : "https://play.google.com/**");
      assert.deepEqual(stores, [fixture.store === "ios" ? DOWNLOAD_IOS_URL : downloadPlayUrl(query)]);
    } else {
      await page.waitForLoadState("networkidle");
      assert.equal(new URL(page.url()).pathname, "/download");
      assert.equal(await page.locator('a[href="' + DOWNLOAD_IOS_URL + '"]').count(), 1);
      assert.equal(await page.locator('img[src^="/download/qr.png"]').isVisible(), true);
      assert.match(await page.locator("html").getAttribute("lang"), /^(en|ro|it|de|fr|es)$/);
      assert.deepEqual(stores, []);
    }
    assert.deepEqual(tracking, [], fixture.name + ": tracking request");
    assert.deepEqual(await context.cookies(), [], fixture.name + ": cookie");
    assert.deepEqual(errors, [], fixture.name);
    results.push({ test: fixture.name, redirect: fixture.store || "none", result: "pass (emulated)" });
    await context.close();
  }
  // Previously granted consent must not initialize any SDK on this destination.
  {
    const { context, page, tracking } = await setup();
    await context.addInitScript(() => {
      localStorage.setItem("wings-cookie-consent-v2", JSON.stringify({ version: 2, analytics: true, marketing: true, coachAnalytics: true, updatedAt: Date.now(), language: "ro" }));
      window.__storageWrites = [];
      Storage.prototype.setItem = function (key) { window.__storageWrites.push(key); };
      Storage.prototype.removeItem = function (key) { window.__storageWrites.push(key); };
    });
    for (const route of ["/download", "/ro/download", "/en/download", "/it/download", "/de/download", "/fr/download", "/es/download"]) {
      await page.goto(base + route, { waitUntil: "networkidle" });
      assert.deepEqual(tracking, []);
      assert.deepEqual(await page.evaluate(() => window.__storageWrites), []);
      assert.equal(await page.locator(".analytics-consent").count(), 0);
      const actual = await page.locator("html").getAttribute("lang");
      if (route === "/download") assert.match(actual, /^(en|ro|it|de|fr|es)$/);
      else assert.equal(actual, route.split("/")[1]);
    }
    assert.deepEqual(await context.cookies(), []);
    await context.close();
  }
  // SSR badges remain usable when JavaScript (and therefore auto-opening) is blocked.
  for (const [name, ua, width, store] of [["iPhone fallback", iphone, 390, "ios"], ["Android fallback", android, 393, "android"], ["desktop", "Desktop", 1440, "android"]]) {
    const { context, page, stores, tracking } = await setup({ userAgent: ua, javaScriptEnabled: false, viewport: { width, height: 900 } });
    await page.goto(`${base}/ro/download?${search}`, { waitUntil: "networkidle" });
    assert.deepEqual(stores, []);
    assert.equal(await page.locator("a img[alt='App Store']").isVisible(), true);
    assert.equal(await page.locator("a img[alt='Google Play']").isVisible(), true);
    assert.ok(await page.locator("main").innerText());
    await page.screenshot({ path: path.join(out, `${name.replaceAll(" ", "-")}.png`), fullPage: true });
    await page.locator(store === "ios" ? 'a[href^="https://apps.apple.com/"]' : 'a[href^="https://play.google.com/"]').click();
    await page.waitForURL(store === "ios" ? "https://apps.apple.com/**" : "https://play.google.com/**");
    assert.deepEqual(stores, [store === "ios" ? DOWNLOAD_IOS_URL : downloadPlayUrl(query)]);
    assert.deepEqual(tracking, []);
    await context.close();
  }
  console.log(JSON.stringify({ cases: results, fallbackWithJavaScriptDisabled: "pass: manual badges navigate on both phone UAs and desktop", previousConsentStillNoTracking: true, screenshots: out, realPhones: "not tested; UA emulation is not a real Safari/Instagram/Facebook device test" }, null, 2));
} finally {
  await browser.close();
}
