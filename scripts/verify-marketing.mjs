import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { testimonials } from "../lib/testimonials.ts";
import { demoMediaKeys, productMedia } from "../lib/product-media.ts";

const { chromium } = createRequire(import.meta.url)("playwright");
const base = process.env.PREVIEW_URL || "http://127.0.0.1:3000";
const out = path.join(process.env.TEMP || "/tmp", "wings-website-2");
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ channel: "msedge", headless: true });
const report = [];

try {
  for (const [width, height] of [
    [320, 740],
    [390, 740],
    [390, 844],
    [768, 1024],
    [1440, 1000],
    [1920, 1080],
  ]) {
    const context = await browser.newContext({
      viewport: { width, height },
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    const response = await page.goto(base, { waitUntil: "networkidle" });
    assert.equal(response.status(), 200);
    assert.equal(await page.locator("h1").count(), 1);
    assert.ok(
      (await page.locator("h1").innerText()).includes("Supercharged by AI"),
    );
    assert.equal(
      await page.locator("video").count(),
      [
        productMedia.workoutImport,
        productMedia.foodTracking,
        productMedia.mealCreation,
        productMedia[demoMediaKeys[0]],
      ].filter((item) => item.sources.length > 0).length,
    );
    assert.equal(
      await page.locator("#coach-stories").count(),
      testimonials.some((item) => item.approvedForPublication) ? 1 : 0,
    );
    assert.equal(
      await page.getByText("Video coming soon", { exact: false }).count(),
      0,
    );
    assert.equal(
      await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      ),
      false,
    );
    const duplicateIds = await page.evaluate(() => {
      const ids = [...document.querySelectorAll("[id]")].map((node) => node.id);
      return ids.filter((id, index) => ids.indexOf(id) !== index);
    });
    assert.deepEqual(duplicateIds, []);
    const brokenAnchors = await page.evaluate(() =>
      [...document.querySelectorAll('a[href*="#"]')]
        .filter((node) => {
          const url = new URL(node.href);
          return (
            url.origin === location.origin &&
            url.pathname === "/" &&
            url.hash &&
            !document.getElementById(decodeURIComponent(url.hash.slice(1)))
          );
        })
        .map((node) => node.getAttribute("href")),
    );
    assert.deepEqual(brokenAnchors, []);
    const textOverflow = await page
      .locator("h1, h2, h3, .marketing-button, .explorer-tabs button")
      .evaluateAll((nodes) =>
        nodes
          .filter(
            (node) =>
              node.getBoundingClientRect().width > 0 &&
              node.scrollWidth > node.clientWidth + 1,
          )
          .map((node) => node.textContent),
      );
    assert.deepEqual(textOverflow, []);
    await page.screenshot({ path: path.join(out, `hero-${width}.png`) });
    const hero = await page.locator(".wings-hero").boundingBox();
    const pricingCards = page.locator("#pricing .price-card");
    assert.equal(await pricingCards.count(), 3);
    assert.equal(
      await pricingCards.first().locator("h3").innerText(),
      "Wings Free",
    );
    assert.equal(
      await pricingCards.first().locator(".price-amount strong").innerText(),
      "€0",
    );
    assert.equal(
      await pricingCards.first().locator(".plan-feature-unavailable").count(),
      0,
    );
    assert.equal(
      await pricingCards
        .first()
        .getByRole("link", { name: "Get Wings Free" })
        .getAttribute("href"),
      "/en#download",
    );
    for (const [index, card] of (await pricingCards.all()).entries()) {
      const features = card.locator(".plan-features li");
      assert.equal(await features.locator("svg").count(), await features.count());
      assert.equal(await features.filter({ hasText: "Supplements" }).count(), 1);
      assert.equal(await features.filter({ hasText: "Pegas" }).count(), 1);
      assert.equal(await features.filter({ hasText: "Athlete Mode" }).count(), index === 0 ? 0 : 1);
    }
    const pro = pricingCards.last();
    assert.equal(await pro.locator(".price-amount strong").innerText(), "€45");
    assert.equal(await pro.locator(".price-capacity").innerText(), "Unlimited active clients");
    assert.equal(await pro.locator("s").count(), 0);
    const nextSection = await page
      .locator(".workflow-band .section-eyebrow")
      .boundingBox();
    assert.ok(
      nextSection.y + nextSection.height < height,
      `Next section should be visible below hero at ${width}x${height}`,
    );

    for (
      let top = 0;
      top < (await page.locator("body").evaluate((node) => node.scrollHeight));
      top += 700
    ) {
      await page.evaluate((y) => scrollTo(0, y), top);
      await page.waitForTimeout(45);
    }
    await page.locator("img").evaluateAll((nodes) =>
      nodes.forEach((node) => {
        node.loading = "eager";
      }),
    );
    await page.waitForFunction(
      () => [...document.images].every((node) => node.complete),
      { timeout: 15000 },
    );
    const brokenImages = await page
      .locator("img")
      .evaluateAll((nodes) =>
        nodes
          .filter((node) => !node.complete || !node.naturalWidth)
          .map((node) => node.src),
      );
    assert.deepEqual(brokenImages, []);

    const tabs = page
      .getByRole("tablist", { name: "Explore Wings workflows" })
      .getByRole("tab");
    assert.equal(await tabs.count(), 6);
    for (let index = 0; index < 6; index++) {
      await tabs.nth(index).click();
      assert.equal(await tabs.nth(index).getAttribute("aria-selected"), "true");
      assert.equal(await page.locator(".explorer-panel:visible").count(), 1);
      assert.equal(
        await page
          .locator(".explorer-panel:visible img, .explorer-panel:visible video")
          .count(),
        1,
      );
    }
    await tabs.nth(5).press("Home");
    assert.equal(
      await tabs.nth(0).evaluate((node) => document.activeElement === node),
      true,
    );
    await tabs.nth(0).press("ArrowDown");
    assert.equal(await tabs.nth(1).getAttribute("aria-selected"), "true");
    await tabs.nth(1).press("End");
    assert.equal(
      await tabs.nth(5).evaluate((node) => document.activeElement === node),
      true,
    );

    const templates = page
      .getByRole("tablist", { name: "Explore Wings templates" })
      .getByRole("tab");
    await templates.nth(0).click();
    await templates.nth(0).press("ArrowRight");
    assert.equal(await templates.nth(1).getAttribute("aria-selected"), "true");
    assert.equal(
      await page.locator("#template-panel-nutrition").isVisible(),
      true,
    );

    if (width < 960) {
      const toggle = page.locator(".menu-toggle");
      await toggle.click();
      assert.equal(await toggle.getAttribute("aria-expanded"), "true");
      await toggle.press("Escape");
      assert.equal(await toggle.getAttribute("aria-expanded"), "false");
      assert.equal(
        await toggle.evaluate((node) => document.activeElement === node),
        true,
      );
    }

    for (const id of ["ai", "demo", "pricing", "client-experience"]) {
      await page.locator(`#${id}`).screenshot({
        path: path.join(out, `${id}-${width}.png`),
        style: ".wings-header { visibility: hidden; }",
      });
    }
    assert.deepEqual(errors, []);
    const pricingPage = await context.newPage();
    await pricingPage.goto(`${base}/pricing`, { waitUntil: "networkidle" });
    assert.equal(
      await pricingPage
        .getByRole("heading", { name: "Wings Free", exact: true })
        .count(),
      1,
    );
    assert.equal(await pricingPage.locator("article").count(), 3);
    assert.equal(
      await pricingPage.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      ),
      false,
    );
    await pricingPage.screenshot({
      path: path.join(out, `pricing-page-${width}.png`),
      fullPage: true,
    });
    report.push({
      width,
      height,
      hero,
      pageHeight: await page
        .locator("body")
        .evaluate((node) => node.scrollHeight),
      errors,
      brokenImages,
    });
    await context.close();
  }

  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto(`${base}/pricing`, { waitUntil: "networkidle" });
  await page
    .getByRole("button", { name: "Start free trial", exact: true })
    .first()
    .click();
  await page.waitForURL("**/login?redirect=/pricing");
  assert.ok(page.url().endsWith("/login?redirect=/pricing"));
  await context.close();
  // Isolated fixtures: all Supabase traffic is intercepted, including billing.
  // These exercise the existing UI without signing in or creating real payments.
  if (fs.existsSync(".env.local")) process.loadEnvFile(".env.local");
  const projectRef = new URL(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
  ).hostname.split(".")[0];
  const trainerId = "00000000-0000-4000-8000-000000000042";
  const user = {
    id: trainerId,
    email: "trainer@example.invalid",
    aud: "authenticated",
    role: "authenticated",
    app_metadata: { provider: "email", providers: ["email"] },
    user_metadata: {},
    created_at: new Date().toISOString(),
  };
  const session = {
    access_token: "fixture-access-token",
    refresh_token: "fixture-refresh-token",
    token_type: "bearer",
    expires_in: 3600,
    expires_at: Math.floor(Date.now() / 1000) + 3600,
    user,
  };
  const billingStates = [];
  for (const state of ["new", "starter-trial", "starter-paid", "pro"]) {
    const fixture = await browser.newContext();
    await fixture.addInitScript(
      ({ key, value }) => localStorage.setItem(key, JSON.stringify(value)),
      { key: `sb-${projectRef}-auth-token`, value: session },
    );
    const calls = [];
    await fixture.route("https://*.supabase.co/**", async (route) => {
      const url = new URL(route.request().url());
      let body;
      let status = 200;
      if (url.pathname === "/auth/v1/user") body = user;
      else if (url.pathname === "/rest/v1/trainers") body = [{ id: trainerId }];
      else if (url.pathname === "/rest/v1/trainer_subscriptions")
        body =
          state === "new"
            ? []
            : [
                {
                  plan_key: state === "pro" ? "pro" : "starter",
                  status: state === "starter-trial" ? "trialing" : "active",
                },
              ];
      else if (url.pathname.startsWith("/functions/v1/")) {
        calls.push({
          path: url.pathname,
          body: route.request().postDataJSON(),
          authorization: route.request().headers().authorization,
        });
        status = url.pathname.endsWith("create-customer-portal-session")
          ? 404
          : 409;
        body = {
          error:
            status === 404
              ? "No customer"
              : "Checkout intercepted by test. No payment was created.",
        };
      } else
        throw new Error(
          `Unexpected backend request in isolated test: ${url.pathname}`,
        );
      await route.fulfill({
        status,
        json: body,
        headers: { "access-control-allow-origin": "*" },
      });
    });
    const billing = await fixture.newPage();
    await billing.goto(`${base}/pricing`, { waitUntil: "networkidle" });
    if (state === "new") {
      await billing
        .getByRole("button", { name: "Start free trial", exact: true })
        .first()
        .click();
      await billing
        .getByRole("alert")
        .filter({ hasText: "Checkout intercepted" })
        .waitFor();
      assert.equal(calls[0].body.plan_key, "starter");
    } else if (state.startsWith("starter")) {
      assert.equal(
        await billing
          .getByRole("button", { name: "Current plan", exact: true })
          .isDisabled(),
        true,
      );
      assert.equal(
        await billing
          .getByRole("button", { name: "Start free trial", exact: true })
          .count(),
        0,
      );
      if (state === "starter-trial")
        await billing
          .getByText("Wings Pro renews at €45/month", {
            exact: false,
          })
          .waitFor();
      else
        await billing
          .getByText("only the prorated difference", { exact: false })
          .waitFor();
      await billing
        .getByRole("button", { name: "Upgrade to Pro", exact: true })
        .click();
      await billing
        .getByRole("alert")
        .filter({ hasText: "Checkout intercepted" })
        .waitFor();
      assert.equal(calls[0].body.plan_key, "pro");
    } else {
      assert.equal(
        await billing
          .getByRole("button", { name: "Current plan", exact: true })
          .isDisabled(),
        true,
      );
      assert.equal(
        await billing
          .getByRole("button", {
            name: "Available through billing portal",
            exact: true,
          })
          .isDisabled(),
        true,
      );
      assert.equal(calls.length, 0);
    }
    if (calls.length) {
      assert.equal(calls[0].body.trainer_id, trainerId);
      assert.equal(calls[0].authorization, "Bearer fixture-access-token");
    }
    await billing
      .getByRole("button", { name: "Manage subscription", exact: true })
      .click();
    await billing
      .getByText(
        "No subscription yet. Choose a plan to start your 14-day free trial.",
        { exact: true },
      )
      .waitFor();
    assert.ok(calls.at(-1).path.endsWith("create-customer-portal-session"));
    billingStates.push({ state, interceptedCalls: calls.length });
    await fixture.close();
  }
  fs.writeFileSync(
    path.join(out, "results.json"),
    JSON.stringify(report, null, 2),
  );
  console.log(
    JSON.stringify(
      {
        report,
        loggedOutCheckout: "returns to existing login flow",
        billingStates,
        screenshots: out,
      },
      null,
      2,
    ),
  );
} finally {
  await browser.close();
}
