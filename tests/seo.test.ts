import { test } from "node:test";
import assert from "node:assert/strict";
import {
  canonicalUrl,
  createPageMetadata,
  publicPages,
  serializeJsonLd,
  SITE_URL,
  utilityPages,
} from "../lib/seo.ts";
import {
  application,
  breadcrumbData,
  organization,
  pageStructuredData,
} from "../lib/structured-data.ts";
import {
  CONSENT_MAX_AGE,
  savedConsent,
  safeAnalyticsLocation,
  safeReferrer,
  validMeasurementId,
} from "../lib/analytics-config.ts";
import { llmsText } from "../lib/llms.ts";
import { faqs } from "../lib/faqs.ts";

test("only explicitly public pages are in the discovery allowlist", () => {
  assert.equal(publicPages.length, 8);
  assert.equal(
    new Set(publicPages.map((page) => page.path)).size,
    publicPages.length,
  );
  for (const page of publicPages)
    assert.ok(
      !/^\/(api|trainer|billing|login|reset-password|confirm)(\/|$)/.test(
        page.path,
      ),
    );
  assert.ok(
    utilityPages.every(
      (page) => !publicPages.some((item) => String(item.path) === page.path),
    ),
  );
});

test("each public page has unique, canonical, indexable and social metadata", () => {
  assert.equal(
    new Set(publicPages.map((page) => page.title)).size,
    publicPages.length,
  );
  assert.equal(
    new Set(publicPages.map((page) => page.description)).size,
    publicPages.length,
  );
  for (const page of publicPages) {
    const metadata = createPageMetadata(page.path);
    assert.deepEqual(metadata.title, { absolute: page.title });
    assert.equal(metadata.alternates?.canonical, canonicalUrl(page.path));
    assert.equal((metadata.robots as { index: boolean }).index, true);
    assert.equal(metadata.openGraph?.url, canonicalUrl(page.path));
    assert.equal(metadata.openGraph?.title, page.title);
    assert.equal(metadata.twitter?.title, page.title);
    assert.equal(new URL(canonicalUrl(page.path)).origin, SITE_URL);
  }
});

test("account and billing metadata is noindex and never includes user query data", () => {
  for (const page of utilityPages) {
    const metadata = createPageMetadata(page.path);
    assert.equal((metadata.robots as { index: boolean }).index, false);
    assert.equal(new URL(String(metadata.alternates?.canonical)).search, "");
    assert.deepEqual(metadata.title, { absolute: page.title });
  }
});

test("breadcrumbs refer to real pages, and homepage does not emit a one-item breadcrumb", () => {
  for (const page of publicPages.filter((page) => page.path !== "/")) {
    const breadcrumb = breadcrumbData(page.path);
    assert.equal(breadcrumb.itemListElement.length, 2);
    assert.equal(breadcrumb.itemListElement[1].item, canonicalUrl(page.path));
  }
  assert.ok(
    !pageStructuredData("/")["@graph"].some(
      (node) => node["@type"] === "BreadcrumbList",
    ),
  );
});

test("software data uses current offers and does not invent ratings or reviews", () => {
  assert.equal(
    organization.legalName,
    "POENAR REMUS PERSOANĂ FIZICĂ AUTORIZATĂ",
  );
  assert.deepEqual(
    application.offers.map((offer) => offer.price),
    [0, 9, 45],
  );
  assert.match(application.offers[2].description, /Unlimited active clients, supplements and Athlete Mode on iOS and Android/);
  assert.equal("aggregateRating" in application, false);
  assert.equal("review" in application, false);
  assert.ok(faqs.every((faq) => faq.question && faq.answer));
});

test("JSON-LD round-trips content and cannot inject a closing script tag", () => {
  const value = { text: "</script><script>alert(1)</script>" };
  const serialized = serializeJsonLd(value);
  assert.equal(serialized.includes("<"), false);
  assert.deepEqual(JSON.parse(serialized), value);
});

test("AI discovery contains current public information and no account routes", () => {
  for (const full of [false, true]) {
    const text = llmsText(full);
    for (const page of publicPages)
      assert.ok(text.includes(canonicalUrl(page.path)));
    assert.ok(text.includes("EUR 9 ") && text.includes("EUR 45 "));
    for (const page of utilityPages)
      assert.equal(text.includes(`${SITE_URL}${page.path}`), false);
    assert.equal(text.includes("token_hash"), false);
  }
});

test("analytics requires an explicit, unexpired preference", () => {
  const now = 2000000000000;
  assert.equal(savedConsent(null, now), null);
  assert.equal(savedConsent("broken", now), null);
  for (const choice of ["granted", "denied"] as const)
    assert.equal(
      savedConsent(JSON.stringify({ choice, updatedAt: now - 10 }), now),
      choice,
    );
  assert.equal(
    savedConsent(
      JSON.stringify({ choice: "granted", updatedAt: now - CONSENT_MAX_AGE }),
      now,
    ),
    null,
  );
  assert.equal(
    savedConsent(
      JSON.stringify({ choice: "granted", updatedAt: now + 1 }),
      now,
    ),
    null,
  );
  assert.equal(
    savedConsent(JSON.stringify({ choice: "true", updatedAt: now }), now),
    null,
  );
  assert.equal(validMeasurementId(undefined), null);
  assert.equal(validMeasurementId("invalid"), null);
  assert.equal(validMeasurementId("G-SEOTEST123"), "G-SEOTEST123");
});

test("analytics excludes account/form routes, unknown parameters and token fragments", () => {
  for (const page of utilityPages)
    assert.equal(safeAnalyticsLocation(page.path), null);
  for (const path of [
    "/api/waitlist-count",
    "/waitlist",
    "/delete-account",
    "/unknown",
  ])
    assert.equal(safeAnalyticsLocation(path), null);
  for (const query of [
    "token_hash=secret",
    "code=secret",
    "email=person%40example.com",
    "session_id=secret",
    "redirect=/trainer/billing",
  ])
    assert.equal(safeAnalyticsLocation("/pricing", query), null);
  assert.equal(
    safeAnalyticsLocation("/", "utm_source=chatgpt.com", "#nutrition"),
    `${SITE_URL}/`,
  );
  assert.equal(safeAnalyticsLocation("/", "", "#access_token=secret"), null);
});

test("analytics referrers contain neither query values nor private paths", () => {
  assert.equal(
    safeReferrer("https://chatgpt.com/c/example?token=secret", SITE_URL),
    "https://chatgpt.com",
  );
  assert.equal(
    safeReferrer(`${SITE_URL}/login?email=person@example.com`, SITE_URL),
    "",
  );
  assert.equal(
    safeReferrer(`${SITE_URL}/pricing?email=person@example.com`, SITE_URL),
    `${SITE_URL}/pricing`,
  );
  assert.equal(safeReferrer("javascript:alert(1)", SITE_URL), "");
});
