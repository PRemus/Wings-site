// Browser verification uses a separately provided Playwright installation.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const base = process.env.PREVIEW_URL || "http://127.0.0.1:3001";
const configured = process.env.EXPECT_GA === "1";
const out = path.join(process.env.TEMP || "/tmp", "wings-seo-audit");
const publicPaths = [
  "/",
  "/pricing",
  "/support",
  "/waitlist",
  "/privacy-policy",
  "/terms-of-service",
  "/cookie-policy",
  "/delete-account",
];
const utilityPaths = [
  "/login",
  "/reset-password",
  "/confirm",
  "/trainer/billing",
  "/trainer/connect/return",
  "/trainer/connect/refresh",
  "/billing/success",
  "/billing/cancel",
];

(async () => {
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch({ channel: "msedge", headless: true });
  const report = {
    configured,
    routes: [],
    resources: [],
    layouts: [],
    consent: {},
  };
  try {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto(base, { waitUntil: "networkidle" });
    const trackingConfigured =
      (await page.locator("footer .analytics-preferences-button").count()) > 0;
    const titles = new Set();
    for (const route of [...publicPaths, ...utilityPaths]) {
      const response = await context.request.get(base + route, {
        headers: { "user-agent": "Googlebot" },
      });
      assert.equal(response.status(), 200, route);
      const html = await response.text();
      const data = await page.evaluate((markup) => {
        const doc = new DOMParser().parseFromString(markup, "text/html");
        const meta = (name) =>
          doc.querySelector(`meta[name="${name}"]`)?.content;
        const og = (name) =>
          doc.querySelector(`meta[property="og:${name}"]`)?.content;
        return {
          title: doc.title,
          description: meta("description"),
          canonical: doc.querySelector('link[rel="canonical"]')?.href,
          robots: meta("robots"),
          googlebot: meta("googlebot"),
          ogTitle: og("title"),
          ogUrl: og("url"),
          ogImage: og("image"),
          twitterTitle: meta("twitter:title"),
          twitterCard: meta("twitter:card"),
          h1: [...doc.querySelectorAll("h1")].map((e) => e.textContent),
          missingAlt: [...doc.querySelectorAll("img")].filter(
            (e) => !e.hasAttribute("alt"),
          ).length,
          schemas: [
            ...doc.querySelectorAll('script[type="application/ld+json"]'),
          ].map((e) => JSON.parse(e.textContent)),
          verification: meta("google-site-verification"),
          bingVerification: meta("msvalidate.01"),
        };
      }, html);
      const publicPage = publicPaths.includes(route);
      assert.ok(data.title && data.description, route);
      assert.ok(!titles.has(data.title), `Duplicate title: ${route}`);
      titles.add(data.title);
      assert.equal(
        new URL(data.canonical).href,
        new URL(`/en${route === "/" ? "" : route}`, "https://www.wingsapp.fit/")
          .href,
      );
      assert.equal(new URL(data.ogUrl).href, new URL(data.canonical).href);
      assert.equal(data.ogTitle, data.title);
      assert.equal(data.twitterTitle, data.title);
      assert.equal(data.twitterCard, "summary_large_image");
      assert.ok(data.ogImage.endsWith("/og-image.png"));
      assert.ok(
        publicPage
          ? data.robots.includes("index, follow") &&
              !data.robots.includes("noindex")
          : data.robots.includes("noindex"),
        route,
      );
      if (!publicPage)
        assert.ok(response.headers()["x-robots-tag"].includes("noindex"));
      assert.ok(
        publicPage
          ? !data.googlebot.includes("noindex")
          : data.googlebot.includes("noindex"),
      );
      if (publicPage) {
        assert.equal(data.missingAlt, 0, `Missing image alt: ${route}`);
        assert.equal(data.h1.length, 1, `Public H1: ${route}`);
      }
      if (configured) {
        assert.equal(data.verification, "SEO_GOOGLE_TEST");
        assert.equal(data.bingVerification, "SEO_BING_TEST");
      }
      for (const schema of data.schemas)
        assert.equal(schema["@context"], "https://schema.org");
      report.routes.push({ route, status: response.status(), ...data });
    }

    const sitemap = await context.request.get(base + "/sitemap.xml");
    assert.equal(sitemap.status(), 200);
    const xml = await sitemap.text();
    const locations = await page.evaluate(
      (source) =>
        [
          ...new DOMParser()
            .parseFromString(source, "application/xml")
            .querySelectorAll("loc"),
        ].map((e) => e.textContent),
      xml,
    );
    const expected = ["en", "ro", "it", "de", "fr", "es"].flatMap((language) =>
      publicPaths.map(
        (route) =>
          `https://www.wingsapp.fit/${language}${route === "/" ? "" : route}`,
      ),
    );
    for (const url of expected) assert.ok(locations.includes(url), url);
    for (const url of locations)
      assert.ok(
        expected.includes(url) ||
          url.startsWith("https://www.wingsapp.fit/coach/") ||
          url === "https://www.wingsapp.fit/coaches",
      );
    const robots = await context.request.get(base + "/robots.txt");
    const rules = await robots.text();
    assert.equal(robots.status(), 200);
    assert.ok(
      rules.includes("User-Agent: *") &&
        rules.includes("Allow: /") &&
        rules.includes("Disallow: /api/"),
    );
    assert.ok(rules.includes("Sitemap: https://www.wingsapp.fit/sitemap.xml"));
    assert.ok(!rules.includes("Disallow: /login"));
    for (const resource of ["/llms.txt", "/llms-full.txt"]) {
      const response = await context.request.get(base + resource);
      assert.equal(response.status(), 200);
      assert.ok(response.headers()["content-type"].includes("text/plain"));
      const text = await response.text();
      assert.ok(
        text.includes("Wings") &&
          text.includes("EUR 10") &&
          text.includes("EUR 20"),
      );
      report.resources.push({ resource, status: response.status() });
    }
    for (const [legacy, destination] of [
      ["/privacy", "/privacy-policy"],
      ["/terms", "/terms-of-service"],
    ]) {
      const response = await context.request.get(base + legacy, {
        maxRedirects: 0,
      });
      assert.equal(response.status(), 308);
      assert.ok(response.headers().location.endsWith(destination));
    }
    const missing = await context.request.get(base + "/not-a-real-wings-page");
    assert.equal(missing.status(), 404);
    assert.ok((await missing.text()).includes("noindex"));
    const api = await context.request.get(base + "/api/waitlist-signup");
    assert.equal(api.status(), 405);
    assert.ok(api.headers()["x-robots-tag"].includes("noindex"));

    for (const width of [390, 1440]) {
      const ui = await context.newPage();
      await ui.setViewportSize({ width, height: 1000 });
      const errors = [];
      ui.on("pageerror", (error) => errors.push(error.message));
      await ui.addInitScript(() => {
        window.__seoPerf = { lcp: 0, cls: 0 };
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries())
            window.__seoPerf.lcp = entry.startTime;
        }).observe({ type: "largest-contentful-paint", buffered: true });
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries())
            if (!entry.hadRecentInput) window.__seoPerf.cls += entry.value;
        }).observe({ type: "layout-shift", buffered: true });
      });
      await ui.goto(base, { waitUntil: "networkidle" });
      assert.equal(await ui.locator("h1").count(), 1);
      assert.equal(
        await ui.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        ),
        false,
      );
      if (!configured && !trackingConfigured) {
        assert.equal(await ui.locator(".analytics-consent").count(), 0);
        assert.equal(
          await ui.locator('script[src*="googletagmanager"]').count(),
          0,
        );
      }
      const schemas = await ui
        .locator('script[type="application/ld+json"]')
        .evaluateAll((nodes) => nodes.map((e) => JSON.parse(e.textContent)));
      const faq = schemas.find((data) => data["@type"] === "FAQPage");
      const visibleFaqs = await ui
        .locator(".faq-list details")
        .evaluateAll((nodes) =>
          nodes.map((e) => ({
            question: e.querySelector("summary").textContent.trim(),
            answer: e.querySelector("p").textContent.trim(),
          })),
        );
      assert.deepEqual(
        faq.mainEntity.map((item) => ({
          question: item.name,
          answer: item.acceptedAnswer.text,
        })),
        visibleFaqs,
      );
      await ui.screenshot({
        path: path.join(
          out,
          `after-${configured ? "configured" : "default"}-${width}.png`,
        ),
      });
      const hero = await ui.locator(".wings-hero").boundingBox();
      for (
        let top = 0;
        top < (await ui.locator("body").evaluate((e) => e.scrollHeight));
        top += 800
      ) {
        await ui.evaluate((y) => scrollTo(0, y), top);
        await ui.waitForTimeout(35);
      }
      const broken = await ui
        .locator("img")
        .evaluateAll((images) =>
          images
            .filter((img) => img.complete && !img.naturalWidth)
            .map((img) => img.src),
        );
      assert.deepEqual(broken, []);
      assert.deepEqual(errors, []);
      report.layouts.push({
        width,
        hero,
        labPerformance: await ui.evaluate(() => window.__seoPerf),
        brokenImages: broken,
        errors,
      });
      await ui.close();
    }

    if (configured) {
      const consentContext = await browser.newContext();
      const requests = [];
      await consentContext.route(
        /googletagmanager\.com|google-analytics\.com/,
        (route) => {
          requests.push(route.request().url());
          // A stub makes no real Google request and simulates the cookie we must clear.
          return route.fulfill({
            contentType: "application/javascript",
            body: "document.cookie='_ga=seo-test; path=/'; window.__gaStubLoaded=true;",
          });
        },
      );
      const consentPage = await consentContext.newPage();
      const views = () =>
        consentPage.evaluate(() =>
          (window.dataLayer || []).filter(
            (item) => item[0] === "event" && item[1] === "page_view",
          ),
        );
      await consentPage.goto(base, { waitUntil: "networkidle" });
      await consentPage.locator(".analytics-consent").waitFor();
      assert.equal(requests.length, 0);
      assert.equal(
        await consentPage.evaluate(() =>
          localStorage.getItem("wings-cookie-consent-v2"),
        ),
        null,
      );
      await consentPage
        .getByRole("button", { name: "Reject all", exact: true })
        .click();
      assert.equal(requests.length, 0);
      assert.equal(await consentPage.locator(".analytics-consent").count(), 0);
      await consentPage
        .getByRole("button", { name: "Cookie settings", exact: true })
        .click();
      await consentPage
        .getByRole("checkbox", {
          name: "Analytics (Google Analytics)",
          exact: true,
        })
        .check();
      await consentPage
        .getByRole("button", { name: "Save choices", exact: true })
        .click();
      await consentPage.waitForFunction(() => window.__gaStubLoaded === true);
      assert.equal(requests.length, 1);
      assert.equal((await views()).length, 1);
      await consentPage.locator('footer a[href$="/support"]').click();
      await consentPage.waitForURL("**/support");
      await consentPage.waitForFunction(
        () =>
          (window.dataLayer || []).filter((item) => item[0] === "event")
            .length === 2,
      );
      assert.equal(requests.length, 1);
      await consentPage
        .locator('footer a[href$="/login?redirect=/trainer/billing"]')
        .click();
      await consentPage.waitForURL("**/login?redirect=**");
      await consentPage.waitForFunction(
        () => window["ga-disable-G-SEOTEST123"] === true,
      );
      assert.equal((await views()).length, 2);
      await consentPage.goto(base, { waitUntil: "networkidle" });
      await consentPage.waitForFunction(() => window.__gaStubLoaded === true);
      await consentPage
        .getByRole("button", { name: "Cookie settings", exact: true })
        .click();
      await consentPage
        .getByRole("button", { name: "Reject all", exact: true })
        .click();
      assert.equal(
        await consentPage.evaluate(() => window["ga-disable-G-SEOTEST123"]),
        true,
      );
      assert.equal(
        (await consentContext.cookies()).some(
          (cookie) => cookie.name === "_ga",
        ),
        false,
      );
      for (const event of await views()) {
        const data = event[2];
        assert.equal(new URL(data.page_location).search, "");
        assert.equal(new URL(data.page_location).hash, "");
      }
      const privateContext = await browser.newContext();
      let privateRequests = 0;
      await privateContext.route(
        /googletagmanager\.com|google-analytics\.com/,
        (route) => {
          privateRequests++;
          return route.abort();
        },
      );
      await privateContext.addInitScript(() =>
        localStorage.setItem(
          "wings-cookie-consent-v2",
          JSON.stringify({
            version: 2,
            analytics: true,
            marketing: false,
            language: "en",
            updatedAt: Date.now(),
          }),
        ),
      );
      const privatePage = await privateContext.newPage();
      await privatePage.goto(base + "/login?email=private-test", {
        waitUntil: "networkidle",
      });
      assert.equal(privateRequests, 0);
      assert.equal(await privatePage.locator(".analytics-consent").count(), 0);
      await privateContext.close();
      await consentContext.close();
      report.consent = {
        noGoogleBeforeConsent: true,
        rejectNoRequest: true,
        oneScript: true,
        uniqueSpaViews: true,
        privateRoutesExcluded: true,
        withdrawDisablesAndClearsCookies: true,
      };
    }
    fs.writeFileSync(
      path.join(out, `results-${configured ? "configured" : "default"}.json`),
      JSON.stringify(report, null, 2),
    );
    console.log(
      JSON.stringify(
        {
          publicPages: publicPaths.length,
          utilityPages: utilityPaths.length,
          resources: report.resources,
          layouts: report.layouts,
          consent: report.consent,
          report: out,
        },
        null,
        2,
      ),
    );
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
