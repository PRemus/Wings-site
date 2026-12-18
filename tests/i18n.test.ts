import assert from "node:assert/strict";
import { test } from "node:test";
import fs from "node:fs";
import { siteLanguages } from "../lib/site-language.ts";
import {
  browserLanguage,
  detectLanguage,
  isLocale,
  languagePath,
  localeRoutes,
  splitLocale,
  translateText,
} from "../lib/i18n/routing.ts";
import { safeMetaUrl, safeMetaReferrer } from "../lib/meta-config.ts";
import { safeAnalyticsLocation } from "../lib/analytics-config.ts";

test("six supported languages and stable locale route parsing", () => {
  assert.equal(isLocale("nl"), false);
  assert.equal(isLocale("ro"), true);
  assert.deepEqual(splitLocale("/ro/pricing"), {
    locale: "ro",
    pathname: "/pricing",
  });
  assert.deepEqual(splitLocale("/en"), { locale: "en", pathname: "/" });
  assert.equal(
    languagePath("/ro/pricing?from=app#plans", "it"),
    "/it/pricing?from=app#plans",
  );
  assert.equal(
    languagePath(
      "/reset-password?token_hash=encoded%2Btoken&type=recovery",
      "ro",
    ),
    "/ro/reset-password?token_hash=encoded%2Btoken&type=recovery",
  );
  for (const target of [
    "wings://login",
    "https://checkout.stripe.com/c/pay/cs_live_fixture",
    "//evil.invalid",
    "/api/waitlist-signup",
    "/coach/person",
    "#section-1",
  ])
    assert.equal(languagePath(target, "ro"), target);
  assert.equal(localeRoutes.length, 16);
});

test("manual preference wins; country then browser then English", () => {
  assert.equal(
    detectLanguage({ saved: "fr", country: "RO", acceptLanguage: "de" }),
    "fr",
  );
  assert.equal(detectLanguage({ country: "IT", acceptLanguage: "en" }), "it");
  assert.equal(detectLanguage({ country: "RO" }), "ro");
  assert.equal(
    detectLanguage({
      country: "CH",
      acceptLanguage: "de-CH,de;q=0.9,en;q=0.8",
    }),
    "de",
  );
  assert.equal(detectLanguage({ country: "XX", acceptLanguage: "ja" }), "en");
  assert.equal(browserLanguage("en;q=0,ro;q=.8,it;q=.9"), "it");
  assert.equal(browserLanguage("en;q=bad,it;q=0,*"), null);
});

test("copy lookup preserves spacing and leaves unknown input unchanged", () => {
  assert.equal(
    translateText("\n Start free trial \n", {
      "Start free trial": "Începe perioada gratuită",
    }),
    "\n Începe perioada gratuită \n",
  );
  assert.equal(translateText("My private message", {}), "My private message");
});

test("all catalog sections have complete translations with no lost markers", () => {
  for (const section of ["ui", "privacy", "terms", "cookies"]) {
    const source = JSON.parse(
      fs.readFileSync(`messages/en/${section}.json`, "utf8"),
    );
    for (const language of siteLanguages.filter((lang) => lang !== "en")) {
      const translations = JSON.parse(
        fs.readFileSync(`messages/${language}/${section}.json`, "utf8"),
      );
      for (const key of Object.keys(source)) {
        assert.ok(
          typeof translations[key] === "string" && translations[key].trim(),
          `${language}/${section}: ${key}`,
        );
        assert.ok(
          !/[⟪⟫⟦⟧]/.test(translations[key]),
          `${language}/${section}: lost marker`,
        );
        assert.ok(
          !/\bK\d+\b/.test(translations[key]),
          `${language}/${section}: malformed protected token`,
        );
        const numbers = (value: string) =>
          (value.match(/\d+/g) ?? []).sort().join(",");
        assert.equal(
          numbers(translations[key]),
          numbers(key),
          `${language}/${section}: changed numeric content`,
        );
        for (const token of key.match(/\b(?:wings|sb)-[a-z0-9-]+/g) ?? []) {
          assert.ok(
            translations[key].includes(token),
            `${language}: changed storage key ${token}`,
          );
        }
        for (const identity of [
          "wings.app@yahoo.com",
          "https://www.wingsapp.fit",
          "POENAR REMUS PERSOANĂ FIZICĂ AUTORIZATĂ",
          "POENAR REMUS PERSOANA FIZICA AUTORIZATA",
        ]) {
          if (key.includes(identity))
            assert.ok(
              translations[key].includes(identity),
              `${language}: changed ${identity}`,
            );
        }
      }
    }
  }
});

test("localized routes retain GDPR and sensitive URL guards", () => {
  const origin = "https://www.wingsapp.fit";
  for (const language of siteLanguages) {
    assert.equal(safeMetaUrl(`${origin}/${language}/pricing`, origin), true);
    assert.equal(
      safeMetaUrl(
        `${origin}/${language}/reset-password?token_hash=secret`,
        origin,
      ),
      false,
    );
    assert.equal(
      safeMetaReferrer(`${origin}/${language}/trainer/billing`),
      false,
    );
    assert.equal(
      safeMetaUrl(`${origin}/${language}?email=private`, origin),
      false,
    );
    assert.equal(
      safeAnalyticsLocation(`/${language}/pricing`),
      `${origin}/${language}/pricing`,
    );
    assert.equal(safeAnalyticsLocation(`/${language}/login`), null);
  }
});
