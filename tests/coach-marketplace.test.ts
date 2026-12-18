import assert from "node:assert/strict";
import { test } from "node:test";
import { marketplaceFilterCount, marketplaceHref, parseMarketParams } from "../lib/coach-marketplace.ts";

test("case and accents in user-authored search terms survive the URL round trip", () => {
  const { filters, locale } = parseMarketParams({ q: "  Ștefan Cluj  ", lang: "ro", country: "ro", city: "Cluj-Napoca" });
  assert.equal(locale, "ro");
  assert.equal(filters.q, "Ștefan Cluj");
  assert.equal(filters.country, "RO");
  assert.match(marketplaceHref(filters), /q=%C8%98tefan\+Cluj/);
});

test("multi-selection is deduplicated, canonicalized and bounded before calling the backend", () => {
  const { filters } = parseMarketParams({ spec: ["fat_loss", "muscle_growth", "fat_loss"], mode: ["online", "unknown", "hybrid"],
    language: ["ro", "ro", "fr"], service: ["weekly_checkins"], gender: "woman", availability: "open" });
  assert.deepEqual(filters.spec, ["fat_loss", "muscle_growth"]);
  assert.deepEqual(filters.mode, ["hybrid", "online"]);
  assert.deepEqual(filters.language, ["fr", "ro"]);
  assert.equal(marketplaceFilterCount(filters), 9);
  assert.match(marketplaceHref({ spec: ["muscle_growth", "fat_loss", "fat_loss"] }), /spec=fat_loss&spec=muscle_growth/);
});

test("decimal bounds are only sent with comparable currency and billing period", () => {
  const { filters, budgetError } = parseMarketParams({ currency: "EUR", period: "month", min: "10,50", max: "65.99", sort: "price-low" });
  assert.equal(budgetError, false);
  assert.equal(filters.min, 1050);
  assert.equal(filters.max, 6599);
  assert.match(marketplaceHref(filters), /min=10.50&max=65.99/);
  for (const unsafe of [{ min: "10" }, { currency: "EUR", max: "99" }, { sort: "price-high" },
    { currency: "EUR", period: "month", min: "100", max: "30" }]) {
    assert.equal(parseMarketParams(unsafe).budgetError, true);
    assert.equal(parseMarketParams(unsafe).filters.min, undefined);
  }
});

test("contact-for-pricing is a separate cohort, and invalid city and cursor input is dropped", () => {
  const { filters, after } = parseMarketParams({
    currency: "EUR", period: "month", pricing: "contact", max: "20", sort: "price-high",
    city: "Cluj", after: "not a cursor",
  });
  assert.deepEqual(filters, { pricing: "contact" });
  assert.equal(after, undefined);
  assert.equal(marketplaceHref(), "/coaches");
});
