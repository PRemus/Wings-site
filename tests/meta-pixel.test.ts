import assert from "node:assert/strict";
import { test } from "node:test";
import { parseCookieChoice, CONSENT_MAX_AGE } from "../lib/cookie-consent.ts";
import {
  metaLandingUrl,
  safeMetaUrl,
  safeMetaReferrer,
  validPixelId,
} from "../lib/meta-config.ts";
import {
  sanitizeMetaParams,
  track,
  trackCustom,
  prepareMeta,
  type MetaParams,
} from "../lib/metaPixel.ts";
import {
  checkoutSessionId,
  matchesMetaSubscription,
  parseMetaCheckout,
  CHECKOUT_TTL,
} from "../lib/meta-checkout-state.ts";
import { cookieCopy } from "../lib/cookie-copy.ts";
import { metaPrivacyCopy } from "../lib/meta-privacy-copy.ts";
import { siteLanguages } from "../lib/site-language.ts";

const origin = "https://www.wingsapp.fit";
const now = Date.parse("2026-12-01T10:00:00Z");
const pending = {
  eventId: "11111111-2222-4333-8444-555555555555",
  sessionId: "cs_test_fixture",
  trainerFingerprint: "a".repeat(64),
  plan: "starter" as const,
  createdAt: now - 60_000,
};

test("marketing requires an explicit current, purpose-specific decision", () => {
  for (const raw of [
    null,
    "bad",
    JSON.stringify({ choice: "granted", updatedAt: now }),
    JSON.stringify({ version: 2, analytics: true, updatedAt: now }),
    JSON.stringify({
      version: 2,
      analytics: true,
      marketing: "true",
      updatedAt: now,
    }),
  ])
    assert.equal(parseCookieChoice(raw, now), null);
  const valid = {
    version: 2,
    analytics: true,
    marketing: false,
    language: "it",
    updatedAt: now,
  };
  assert.equal(parseCookieChoice(JSON.stringify(valid), now)?.marketing, false);
  assert.equal(
    parseCookieChoice(
      JSON.stringify({ ...valid, updatedAt: now - CONSENT_MAX_AGE }),
      now,
    ),
    null,
  );
  assert.equal(
    parseCookieChoice(JSON.stringify({ ...valid, updatedAt: now + 1 }), now),
    null,
  );
});

test("optional pixel ID fails closed when absent or malformed", () => {
  for (const value of [
    undefined,
    "",
    "bad",
    "123<script>",
    "123",
    "1".repeat(21),
  ])
    assert.equal(validPixelId(value), null);
  assert.equal(validPixelId("123456789012345"), "123456789012345");
});

test("sensitive routes and token/PII URLs cannot initialize the Pixel", () => {
  for (const path of [
    "/login",
    "/trainer/billing",
    "/reset-password",
    "/confirm",
    "/delete-account",
    "/coaching/apply/coach",
    "/coach/person",
    "/coach/preview",
    "/coaches",
    "/api/waitlist-signup",
    "/billing/success?session_id=cs_test_fixture",
  ])
    assert.equal(safeMetaUrl(origin + path, origin), false, path);
  for (const query of [
    "email=person%40example.com",
    "token_hash=secret",
    "access_token=secret",
    "session_id=secret",
    "q=health",
    "lang=not-a-language",
  ])
    assert.equal(safeMetaUrl(`${origin}/?${query}`, origin), false);
  assert.equal(safeMetaUrl(`${origin}/#access_token=secret`, origin), false);
  assert.equal(safeMetaUrl(`${origin}/billing/success`, origin, true), true);
  assert.equal(safeMetaUrl(`${origin}/waitlist`, origin), true);
});

test("campaign normalization drops all UTM values before the SDK is initialized", () => {
  const clean = metaLandingUrl(
    `${origin}/?utm_content=person%40example.com&utm_campaign=Romania+Launch&fbclid=IwFixture123&lang=ro#ai`,
    origin,
  );
  assert.equal(clean?.search, "?fbclid=IwFixture123&lang=ro");
  assert.equal(metaLandingUrl(`${origin}/?email=private`, origin), null);
  assert.equal(metaLandingUrl("https://other.invalid/", origin), null);
  assert.equal(
    safeMetaReferrer(`${origin}/reset-password?token_hash=secret`),
    false,
  );
  assert.equal(safeMetaReferrer("https://l.facebook.com/"), true);
  assert.equal(safeMetaReferrer(`${origin}/trainer/billing`), false);
  assert.equal(
    safeMetaUrl("https://private:secret@www.wingsapp.fit/", origin),
    false,
  );
});

test("event parameters are runtime allowlisted, not just TypeScript-typed", () => {
  const raw = {
    email: "person@example.com",
    phone: "+40123456789",
    full_name: "Private Person",
    content_name: "person@example.com",
    language: "unknown",
    store: "ios",
    plan: "free",
    value: Infinity,
    currency: "EUR",
  } as unknown as MetaParams;
  assert.deepEqual(sanitizeMetaParams(raw), { store: "ios", currency: "EUR" });
  assert.deepEqual(
    sanitizeMetaParams({
      store: "android",
      language: "ro",
      content_name: "Wings app download",
      source: "store_button",
    }),
    {
      store: "android",
      language: "ro",
      content_name: "Wings app download",
      source: "store_button",
    },
  );
  assert.equal(track("Lead", raw), false);
  assert.equal(trackCustom("DownloadIntent", raw), false);
  assert.equal(prepareMeta(), false);
});

test("subscription attribution accepts the Pro price and rejects values above it", () => {
  assert.deepEqual(sanitizeMetaParams({ plan: "pro", value: 45 }), { plan: "pro", value: 45 });
  assert.deepEqual(sanitizeMetaParams({ value: 46 }), {});
});

test("checkout attribution requires an expiring local marker tied to Stripe", () => {
  assert.equal(
    checkoutSessionId("https://checkout.stripe.com/c/pay/cs_live_fixture#safe"),
    "cs_live_fixture",
  );
  assert.equal(
    checkoutSessionId("https://evil.invalid/c/pay/cs_live_fixture"),
    null,
  );
  assert.equal(
    checkoutSessionId(`${origin}/billing/success?upgraded=pro`),
    null,
  );
  assert.deepEqual(parseMetaCheckout(JSON.stringify(pending), now), pending);
  assert.equal(
    parseMetaCheckout(
      JSON.stringify({ ...pending, createdAt: now - CHECKOUT_TTL - 1 }),
      now,
    ),
    null,
  );
  assert.equal(
    parseMetaCheckout(
      JSON.stringify({ ...pending, trainerFingerprint: "user-id" }),
      now,
    ),
    null,
  );
});

test("stale, canceled, mismatched and unconfirmed subscriptions do not convert", () => {
  const row = {
    plan_key: "starter",
    status: "trialing",
    stripe_subscription_id: "sub_fixture",
    created_at: new Date(pending.createdAt + 1000).toISOString(),
    trial_end: new Date(now + 86_400_000).toISOString(),
    current_period_end: new Date(now + 86_400_000).toISOString(),
  };
  assert.equal(matchesMetaSubscription(pending, row, now), true);
  for (const changed of [
    { status: "canceled" },
    { status: "incomplete" },
    { plan_key: "pro" },
    { stripe_subscription_id: null },
    { created_at: "2025-01-01" },
    { trial_end: "2025-01-01" },
  ])
    assert.equal(
      matchesMetaSubscription(pending, { ...row, ...changed }, now),
      false,
    );
  assert.equal(matchesMetaSubscription(pending, null, now), false);
});

test("consent and Meta privacy notices exist in all six languages", () => {
  for (const language of siteLanguages) {
    assert.ok(
      Object.values(cookieCopy[language]).every((text) => text.length > 0),
    );
    assert.equal(metaPrivacyCopy[language].paragraphs.length, 4);
    const text = metaPrivacyCopy[language].paragraphs.join(" ");
    for (const marker of [
      "Meta Platforms Ireland Limited",
      "180",
      "localStorage",
      "sessionStorage",
      "wings.app@yahoo.com",
    ])
      assert.ok(text.includes(marker));
  }
});
