import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import { cookieCopy } from "../lib/cookie-copy.ts";

const { chromium } = createRequire(import.meta.url)("playwright");
const base = process.env.PREVIEW_URL || "http://127.0.0.1:3000";
const out = path.join(process.env.TEMP || "/tmp", "wings-meta-pixel");
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ channel: "msedge", headless: true });
const results = [];
const key = "wings-cookie-consent-v2";
const metaDomain =
  /https:\/\/([^/]+\.)?(facebook\.com|facebook\.net|fbcdn\.net)\//;
const googleDomain = /googletagmanager\.com|google-analytics\.com/;
const stub = `(() => {
  window.__metaCalls = []; window.__metaEvents = [];
  let granted = false;
  const deliver = (...args) => {
    window.__metaCalls.push(args);
    if(args[0] === 'consent') { granted = args[1] === 'grant'; if(granted) { document.cookie='_fbp=fixture; Path=/'; document.cookie='_fbc=fixture; Path=/'; } }
    if((args[0] === 'trackSingle' || args[0] === 'trackSingleCustom') && granted) {
      window.__metaEvents.push({name:args[2],params:args[3],options:args[4]});
      fetch('https://www.facebook.com/tr/?ev='+args[2],{mode:'no-cors'}).catch(()=>{});
    }
  };
  const queue = [...window.fbq.queue]; window.fbq.queue.length=0; window.fbq.callMethod=deliver;
  queue.forEach(args=>deliver(...args)); window.__metaLoaded=true;
})();`;

async function setup({ choice, locale = "en-US", blocked = false } = {}) {
  const context = await browser.newContext({ locale, reducedMotion: "reduce" });
  const requests = [];
  const google = [];
  const errors = [];
  await context.route(metaDomain, async (route) => {
    requests.push(route.request().url());
    if (route.request().url().includes("fbevents.js"))
      await route.fulfill({
        contentType: "application/javascript",
        body: stub,
      });
    else
      await route.fulfill({
        status: 204,
        headers: { "access-control-allow-origin": "*" },
      });
  });
  await context.route(googleDomain, async (route) => {
    google.push(route.request().url());
    await route.fulfill({
      contentType: "application/javascript",
      body: "window.__gaLoaded=true;",
    });
  });
  await context.addInitScript(
    ({ choice, key, blocked }) => {
      if (choice) localStorage.setItem(key, JSON.stringify(choice));
      if (blocked)
        Storage.prototype.setItem = function () {
          throw new DOMException("Storage blocked", "SecurityError");
        };
      // Keep actual download-click gestures in this tab without visiting a store.
      document.addEventListener(
        "click",
        (event) => {
          if (
            event.target instanceof Element &&
            event.target.closest("a[data-meta-download]")
          )
            event.preventDefault();
        },
        true,
      );
    },
    { choice, key, blocked },
  );
  const page = await context.newPage();
  page.on("pageerror", (error) => errors.push(error.message));
  return { context, page, requests, google, errors };
}
const granted = () => ({
  version: 2,
  analytics: false,
  marketing: true,
  language: "en",
  updatedAt: Date.now(),
});
const events = (page) => page.evaluate(() => window.__metaEvents || []);
async function ready(page) {
  await page.waitForFunction(
    () => window.__metaLoaded === true && window.__metaEvents.length >= 1,
  );
}

try {
  const main = await setup();
  await main.page.goto(
    base + "/?utm_campaign=Romania+Launch&fbclid=IwFixture123",
    { waitUntil: "networkidle" },
  );
  assert.equal(main.requests.length, 0);
  assert.equal(main.google.length, 0);
  assert.equal(
    await main.page.locator(".analytics-consent input:checked").count(),
    0,
  );
  await main.page.locator('.hero-copy [data-meta-download="ios"]').click();
  assert.equal(main.requests.length, 0);
  await main.page
    .getByRole("button", { name: "Accept all", exact: true })
    .click();
  await ready(main.page);
  assert.deepEqual(
    (await events(main.page)).map((event) => event.name),
    ["PageView", "ViewContent"],
  );
  assert.equal(
    new URL(main.page.url()).searchParams.has("utm_campaign"),
    false,
  );
  assert.equal(
    new URL(main.page.url()).searchParams.get("fbclid"),
    "IwFixture123",
  );
  assert.equal(
    await main.page.evaluate(() => window.fbq.disablePushState),
    true,
  );
  const init = await main.page.evaluate(() =>
    window.__metaCalls.find((args) => args[0] === "init"),
  );
  assert.deepEqual(init[2], {});
  assert.equal(
    await main.page.evaluate(() =>
      window.__metaCalls.some(
        (args) =>
          args[0] === "set" && args[1] === "autoConfig" && args[2] === false,
      ),
    ),
    true,
  );
  await main.page.locator('.hero-copy [data-meta-download="ios"]').click();
  await main.page.evaluate(() => {
    document.documentElement.lang = "it";
  });
  await main.page.locator('.hero-copy [data-meta-download="android"]').click();
  await main.page.evaluate(() => {
    document.documentElement.lang = "en";
  });
  await main.page.locator('#pricing [data-meta-download="options"]').click();
  const leads = (await events(main.page)).filter(
    (event) => event.name === "Lead",
  );
  assert.deepEqual(
    leads.map((event) => event.params.store),
    ["ios", "android", undefined],
  );
  assert.equal(leads[1].params.language, "it");
  assert.equal(new Set(leads.map((event) => event.options.eventID)).size, 3);
  await main.page.locator('footer a[href$="/pricing"]').click();
  await main.page.waitForURL("**/pricing");
  await main.page.waitForFunction(
    () =>
      window.__metaEvents.filter((event) => event.name === "PageView")
        .length === 2,
  );
  assert.equal(
    (await events(main.page)).filter((event) => event.name === "ViewContent")
      .length,
    2,
  );
  assert.equal(
    (await events(main.page)).filter((event) => event.name === "Lead").length,
    3,
  );
  assert.equal(
    main.requests.filter((url) => url.includes("fbevents.js")).length,
    1,
  );
  await main.page.locator('footer a[href$="/support"]').click();
  await main.page.waitForURL("**/support");
  await main.page.waitForFunction(
    () =>
      window.__metaEvents.filter((event) => event.name === "PageView")
        .length === 3,
  );
  results.push(
    "consent gate, SPA page views, content views, native download clicks and unique event IDs",
  );

  await main.page.goto(base + "/waitlist", { waitUntil: "networkidle" });
  await ready(main.page);
  let signupStatus = 500;
  await main.context.route("**/api/waitlist-signup", (route) =>
    route.fulfill({
      status: signupStatus,
      json:
        signupStatus === 200
          ? { message: "You're on the list!" }
          : { error: "Test error" },
    }),
  );
  await main.context.route("**/api/waitlist-count", (route) =>
    route.fulfill({ json: { count: 324 } }),
  );
  await main.page
    .getByRole("button", { name: "Join the waitlist", exact: true })
    .click();
  assert.equal(
    (await events(main.page)).filter(
      (event) => event.name === "CompleteRegistration",
    ).length,
    0,
  );
  await main.page.getByPlaceholder("Jane Smith").fill("Private Fixture Person");
  await main.page
    .getByPlaceholder("jane@example.com")
    .fill("fixture@example.invalid");
  await main.page
    .getByRole("button", { name: "Personal Trainer", exact: true })
    .click();
  await main.page.getByPlaceholder("Romania").fill("Romania");
  await main.page.locator("form select").selectOption("instagram");
  await main.page.getByRole("checkbox").first().click();
  await main.page
    .getByRole("button", { name: "Join the waitlist", exact: true })
    .click();
  await main.page.getByText("Test error", { exact: true }).waitFor();
  assert.equal(
    (await events(main.page)).filter(
      (event) => event.name === "CompleteRegistration",
    ).length,
    0,
  );
  signupStatus = 200;
  await main.page
    .getByRole("button", { name: "Join the waitlist", exact: true })
    .click();
  await main.page.waitForFunction(() =>
    window.__metaEvents.some((event) => event.name === "CompleteRegistration"),
  );
  const registered = (await events(main.page)).filter(
    (event) => event.name === "CompleteRegistration",
  );
  assert.equal(registered.length, 1);
  assert.equal(
    JSON.stringify(registered).includes("fixture@example.invalid"),
    false,
  );
  assert.equal(JSON.stringify(registered).includes("Private Fixture"), false);
  results.push(
    "waitlist validation/error do not convert; successful mocked submission converts once without form data",
  );
  await main.context.close();

  const reject = await setup();
  await reject.page.goto(base, { waitUntil: "networkidle" });
  await reject.page
    .getByRole("button", { name: "Reject all", exact: true })
    .click();
  await reject.page.reload({ waitUntil: "networkidle" });
  assert.equal(reject.requests.length, 0);
  await reject.page
    .getByRole("button", { name: "Cookie settings", exact: true })
    .click();
  await reject.page
    .getByRole("checkbox", { name: "Marketing (Meta Pixel)", exact: true })
    .check();
  await reject.page
    .getByRole("button", { name: "Save choices", exact: true })
    .click();
  await ready(reject.page);
  assert.equal(reject.google.length, 0);
  assert.equal(
    (await reject.context.cookies()).some((cookie) => cookie.name === "_fbp"),
    true,
  );
  await reject.page
    .getByRole("button", { name: "Cookie settings", exact: true })
    .click();
  const count = reject.requests.length;
  await Promise.all([
    reject.page.waitForNavigation({ waitUntil: "networkidle" }),
    reject.page
      .getByRole("button", { name: "Reject all", exact: true })
      .click(),
  ]);
  await reject.page.locator('.hero-copy [data-meta-download="ios"]').click();
  assert.equal(reject.requests.length, count);
  assert.equal(
    (await reject.context.cookies()).some(
      (cookie) => cookie.name === "_fbp" || cookie.name === "_fbc",
    ),
    false,
  );
  assert.equal(
    await reject.page.evaluate(() => typeof window.fbq),
    "undefined",
  );
  results.push(
    "reject persists; marketing-only is independent of GA; withdrawal removes cookies and unloads SDK",
  );
  await reject.context.close();

  const shared = await setup();
  await shared.page.goto(base, { waitUntil: "networkidle" });
  await shared.page
    .getByRole("button", { name: "Accept all", exact: true })
    .click();
  await ready(shared.page);
  const sibling = await shared.context.newPage();
  await sibling.goto(base + "/support", { waitUntil: "networkidle" });
  await ready(sibling);
  const sharedCount = shared.requests.length;
  const originalReload = shared.page.waitForNavigation({
    waitUntil: "networkidle",
  });
  await sibling
    .getByRole("button", { name: "Cookie settings", exact: true })
    .click();
  await Promise.all([
    sibling.waitForNavigation({ waitUntil: "networkidle" }),
    sibling.getByRole("button", { name: "Reject all", exact: true }).click(),
  ]);
  await originalReload;
  assert.equal(shared.requests.length, sharedCount);
  assert.equal(
    await shared.page.evaluate(() => typeof window.fbq),
    "undefined",
  );
  await shared.context.close();
  results.push("marketing withdrawal synchronizes across open tabs");

  const analytics = await setup();
  await analytics.page.goto(base, { waitUntil: "networkidle" });
  await analytics.page
    .getByRole("button", { name: "Customize choices", exact: true })
    .click();
  const analyticsToggle = analytics.page.getByRole("checkbox", {
    name: "Analytics (Google Analytics)",
    exact: true,
  });
  if (await analyticsToggle.count()) {
    await analyticsToggle.check();
    await analytics.page
      .getByRole("button", { name: "Save choices", exact: true })
      .click();
    await analytics.page.waitForFunction(() => window.__gaLoaded === true);
    assert.equal(analytics.requests.length, 0);
    results.push("analytics-only consent never loads Meta");
  }
  await analytics.context.close();

  for (const [label, choice] of [
    ["expired", { ...granted(), updatedAt: Date.now() - 181 * 86_400_000 }],
    ["legacy", { choice: "granted", updatedAt: Date.now() }],
  ]) {
    const fixture = await setup({ choice });
    await fixture.page.goto(base, { waitUntil: "networkidle" });
    assert.equal(fixture.requests.length, 0);
    results.push(`${label} choice does not grant marketing`);
    await fixture.context.close();
  }
  const blocked = await setup({ blocked: true });
  await blocked.page.goto(base, { waitUntil: "networkidle" });
  await blocked.page
    .getByRole("button", { name: "Accept all", exact: true })
    .click();
  await blocked.page.locator(".analytics-consent [role=alert]").waitFor();
  assert.equal(blocked.requests.length, 0);
  assert.equal(blocked.google.length, 0);
  await blocked.context.close();
  results.push("blocked storage fails closed");

  const legacy = await setup();
  await legacy.context.addInitScript(() => {
    localStorage.setItem(
      "wings-analytics-consent-v1",
      JSON.stringify({
        choice: "granted",
        updatedAt: Date.now(),
      }),
    );
  });
  await legacy.page.goto(base, { waitUntil: "networkidle" });
  assert.equal(legacy.requests.length, 0);
  assert.equal(legacy.google.length, 0);
  await legacy.context.close();
  results.push(
    "previous analytics-only consent never grants marketing consent",
  );

  for (const locale of ["en", "ro", "it", "de", "fr", "es"]) {
    const fixture = await setup({ locale });
    await fixture.page.setViewportSize({ width: 390, height: 844 });
    await fixture.page.goto(base + `/?lang=${locale}`, {
      waitUntil: "networkidle",
    });
    const banner = fixture.page.locator(".analytics-consent");
    assert.equal(await banner.getAttribute("lang"), locale);
    assert.equal(await banner.getByRole("checkbox").count(), 0);
    await fixture.page
      .getByText(cookieCopy[locale].metaConsent, { exact: true })
      .waitFor();
    await banner
      .getByRole("button", { name: cookieCopy[locale].customize, exact: true })
      .click();
    assert.equal(await banner.locator("input:checked").count(), 0);
    await fixture.page
      .getByRole("button", { name: cookieCopy[locale].reject, exact: true })
      .waitFor();
    assert.equal(
      await fixture.page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      ),
      false,
    );
    await banner.screenshot({ path: path.join(out, `consent-${locale}.png`) });
    assert.equal(fixture.requests.length, 0);
    await fixture.context.close();
  }
  results.push("all six banner translations and mobile widths");

  for (const route of [
    "/login",
    "/reset-password",
    "/confirm",
    "/delete-account",
    "/coaching/status",
    "/billing/success?session_id=cs_test_unverified",
    "/?email=fixture%40example.invalid",
  ]) {
    const fixture = await setup({ choice: granted() });
    await fixture.page.goto(base + route, { waitUntil: "networkidle" });
    assert.equal(fixture.requests.length, 0, route);
    await fixture.context.close();
  }
  results.push(
    "private/token/form URLs and unverified Stripe returns do not load Meta",
  );

  // Isolated, authenticated backend fixtures. No request reaches Supabase/Stripe.
  if (fs.existsSync(".env.local")) process.loadEnvFile(".env.local");
  const project = new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname.split(
    ".",
  )[0];
  const trainerId = "00000000-0000-4000-8000-000000000042";
  const user = {
    id: trainerId,
    aud: "authenticated",
    role: "authenticated",
    email: "trainer@example.invalid",
    app_metadata: {},
    user_metadata: {},
    created_at: new Date().toISOString(),
  };
  for (const state of ["trialing", "active", "canceled", "old"]) {
    const fixture = await setup({ choice: granted() });
    const eventId = "11111111-2222-4333-8444-555555555555";
    const pending = {
      eventId,
      sessionId: "cs_test_fixture",
      trainerFingerprint: createHash("sha256").update(trainerId).digest("hex"),
      plan: "starter",
      createdAt: Date.now() - 5000,
    };
    await fixture.context.addInitScript(
      ({ pending, user, project }) => {
        if (sessionStorage.getItem("fixture-seeded")) return;
        sessionStorage.setItem("fixture-seeded", "true");
        sessionStorage.setItem(
          "wings-meta-checkout-v1",
          JSON.stringify(pending),
        );
        localStorage.setItem(
          `sb-${project}-auth-token`,
          JSON.stringify({
            access_token: "fixture-access-token",
            refresh_token: "fixture-refresh-token",
            token_type: "bearer",
            expires_in: 3600,
            expires_at: Math.floor(Date.now() / 1000) + 3600,
            user,
          }),
        );
      },
      { pending, user, project },
    );
    let queries = 0;
    await fixture.context.route("https://*.supabase.co/**", async (route) => {
      const url = new URL(route.request().url());
      let data;
      if (url.pathname === "/auth/v1/user") data = user;
      else if (url.pathname === "/rest/v1/trainers") data = [{ id: trainerId }];
      else if (url.pathname === "/rest/v1/trainer_subscriptions") {
        queries++;
        data = [
          {
            plan_key: "starter",
            status: state === "old" ? "trialing" : state,
            stripe_subscription_id: "sub_fixture",
            created_at:
              state === "old"
                ? "2020-01-01"
                : new Date(pending.createdAt + 1000).toISOString(),
            trial_end: new Date(Date.now() + 86_400_000).toISOString(),
            current_period_end: new Date(Date.now() + 86_400_000).toISOString(),
          },
        ];
      } else throw new Error("Unexpected backend fixture request");
      await route.fulfill({
        json: data,
        headers: { "access-control-allow-origin": "*" },
      });
    });
    await fixture.page.goto(
      base + "/billing/success?session_id=cs_test_fixture",
      { waitUntil: "networkidle" },
    );
    if (state === "trialing" || state === "active") {
      await fixture.page.waitForFunction(() =>
        window.__metaEvents?.some((event) => event.name === "Subscribe"),
      );
      const converted = (await events(fixture.page)).filter(
        (event) => event.name === "Subscribe",
      );
      assert.equal(converted.length, 1);
      assert.equal(converted[0].params.value, state === "trialing" ? 0 : 10);
      assert.equal(converted[0].params.currency, "EUR");
      assert.equal(converted[0].options.eventID, eventId);
      assert.equal(new URL(fixture.page.url()).search, "");
      assert.equal(JSON.stringify(converted).includes(trainerId), false);
      assert.equal(
        JSON.stringify(converted).includes("trainer@example.invalid"),
        false,
      );
      assert.equal(
        await fixture.page.evaluate(() =>
          sessionStorage.getItem("wings-meta-checkout-v1"),
        ),
        null,
      );
      const requestCount = fixture.requests.length;
      await fixture.page.reload({ waitUntil: "networkidle" });
      assert.equal(fixture.requests.length, requestCount);
      assert.equal((await events(fixture.page)).length, 0);
    } else {
      await fixture.page.waitForTimeout(500);
      assert.equal(fixture.requests.length, 0);
    }
    assert.ok(queries > 0);
    assert.deepEqual(fixture.errors, []);
    await fixture.context.close();
  }
  results.push(
    "backend-confirmed trial Subscribe=0 EUR, active Subscribe=monthly reference; canceled/old rows do not convert",
  );
  console.log(
    JSON.stringify(
      { passed: results, screenshots: out, realMetaEvents: 0, realPayments: 0 },
      null,
      2,
    ),
  );
} finally {
  await browser.close();
}
