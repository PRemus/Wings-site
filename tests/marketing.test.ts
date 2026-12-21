import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import {
  productMedia,
  demoMediaKeys,
  type ProductMedia,
} from "../lib/product-media.ts";
import { screenshots } from "../lib/marketing.ts";
import { aiAllowances } from "../lib/ai-marketing.ts";
import { freeTrainerPlan, PRO_MONTHLY_EUR, trainerPlans, WEB_DISCOUNT_PERCENT } from "../lib/plans.ts";
import { pricingFeatures } from "../lib/pricing-presentation.ts";
import { testimonials } from "../lib/testimonials.ts";
import { faqs } from "../lib/faqs.ts";
import { application } from "../lib/structured-data.ts";
import { llmsText } from "../lib/llms.ts";

test("every workflow has a real, existing screenshot and no pretend video", () => {
  const media: ProductMedia[] = Object.values(productMedia);
  assert.equal(new Set(media.map((item) => item.id)).size, media.length);
  for (const item of media) {
    assert.ok(item.title && item.description && item.caption);
    assert.equal(item.steps.length, 3);
    assert.ok(
      existsSync(resolve("public", screenshots[item.screen].src.slice(1))),
    );
    for (const source of item.sources) {
      assert.ok(["video/mp4", "video/webm"].includes(source.type));
      assert.ok(source.src);
      if (source.src.startsWith("/"))
        assert.ok(existsSync(resolve("public", source.src.slice(1))));
      else assert.equal(new URL(source.src).protocol, "https:");
    }
    assert.equal(/coming soon/i.test(JSON.stringify(item)), false);
  }
});

test("demo choices are unique and cover all three AI workflows", () => {
  assert.equal(new Set(demoMediaKeys).size, demoMediaKeys.length);
  for (const key of [
    "workoutImport",
    "foodTracking",
    "mealCreation",
  ] as const) {
    assert.ok(demoMediaKeys.includes(key));
  }
});

test("marketing retains real prices and separates the verified AI allowances", () => {
  assert.deepEqual(
    trainerPlans.map((plan) => [plan.key, plan.appPrice, plan.price, plan.limit]),
    [
      ["starter", 10, 9, "Up to 5 active clients"],
      ["pro", 50, 45, "Unlimited active clients"],
    ],
  );
  // The website (Stripe) price is exactly 10% below the store price.
  assert.equal(WEB_DISCOUNT_PERCENT, 10);
  assert.equal(PRO_MONTHLY_EUR, 45);
  assert.match(llmsText(), /Wings Pro costs EUR 45 per month on the web for unlimited active clients/);
  assert.deepEqual(aiAllowances.planImportsMonthly, { free: 1, starter: 5, pro: 30 });
  assert.deepEqual(aiAllowances.mealCreationsMonthly, { starter: 5, pro: 15 });
  assert.deepEqual(aiAllowances.workoutCreditPacks, [10, 30, 100]);
  const answer = faqs.find((item) =>
    item.question.startsWith("What AI usage"),
  )!.answer;
  for (const text of [
    "each client can try 1 meal photo analysis once",
    "Clients can buy extra credits",
    "30 on Pro",
    "5 on Starter",
    "15 on Pro",
    "do not roll over",
    "Nutrition import packs are not yet available",
    "never expire",
  ])
    assert.ok(answer.includes(text));
});

test("Pegas is listed once on every trainer plan and the FAQ explains the daily allowance", () => {
  for (const plan of ["free", "starter", "pro"] as const) {
    const rows = pricingFeatures(plan).filter((feature) => feature.key === "pegas");
    assert.equal(rows.length, 1);
    assert.ok(rows[0].included && application.featureList.includes(rows[0].label));
    assert.match(rows[0].label, /Pegas.*AI guide/);
  }
  const answer = faqs.find((entry) => entry.question.includes("Pegas"))!.answer;
  assert.match(answer, /Free, Starter and Pro/);
  assert.match(answer, /30 AI-generated answers per day/);
  assert.ok(llmsText().includes(answer));
});

test("all plans include supplements and only Starter and Pro include mobile Athlete Mode", () => {
  for (const plan of ["free", "starter", "pro"] as const) {
    const features = pricingFeatures(plan);
    const included = features.filter((feature) => feature.included).map((feature) => feature.key);
    assert.equal(included.filter((key) => key === "supplements").length, 1);
    assert.equal(included.filter((key) => key === "athleteMode").length, plan === "free" ? 0 : 1);
    const offer = application.offers.find((item) => item.name === (plan === "free"
      ? freeTrainerPlan.name : trainerPlans.find((p) => p.key === plan)!.name))!;
    assert.match(offer.description, /supplements/i);
    assert.equal(offer.description.includes("Athlete Mode"), plan !== "free");
  }
});

test("Free is the zero-price app tier with two clients, monthly AI and no checkout plan", () => {
  assert.equal(freeTrainerPlan.price, 0);
  assert.equal(freeTrainerPlan.clientLimit, 2);
  assert.equal(
    trainerPlans.some((plan) => String(plan.key) === "free"),
    false,
  );
  const features = pricingFeatures("free");
  assert.ok(features.every((feature) => feature.included));
  assert.deepEqual(features.find((feature) => feature.key === "aiClient"), {
    key: "aiClient", included: true, label: "1 AI meal photo analysis per client, once",
  });
  for (const plan of ["starter","pro"] as const) {
    assert.equal(pricingFeatures(plan).find((feature) => feature.key === "aiClient")?.label,
      `AI meal analyses per client / month · ${plan === "pro" ? 10 : 5}`);
  }
  for (const plan of ["starter", "pro"] as const)
    assert.ok(pricingFeatures(plan).every((feature) => feature.included));
  assert.ok(llmsText().includes("Monthly AI imports are included"));
});

test("AI nutrition caveats and capabilities are consistent with discovery data", () => {
  const answer = faqs.find(
    (item) => item.question === "How does AI food tracking work?",
  )!.answer;
  assert.ok(answer.includes("estimates") && answer.includes("adjust"));
  for (const full of [false, true]) {
    const text = llmsText(full);
    assert.ok(
      text.includes("AI workout imports") && text.includes("estimates"),
    );
    assert.equal(text.includes("labeled coming soon"), false);
  }
  assert.ok(
    application.featureList.some((item) => item.startsWith("AI workout")),
  );
  assert.equal("aggregateRating" in application, false);
});

test("publication-approved customer stories must have real attribution", () => {
  assert.equal(
    new Set(testimonials.map((item) => item.id)).size,
    testimonials.length,
  );
  for (const item of testimonials.filter(
    (entry) => entry.approvedForPublication,
  )) {
    assert.ok(item.quote.trim() && item.name.trim() && item.role.trim());
    if (item.sourceUrl)
      assert.equal(new URL(item.sourceUrl).protocol, "https:");
  }
});
