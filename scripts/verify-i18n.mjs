import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
const base = process.env.PREVIEW_URL || "http://127.0.0.1:3000";
const languages = ["en", "ro", "it", "de", "fr", "es"];
const publicPaths = [
  "",
  "/pricing",
  "/support",
  "/privacy-policy",
  "/terms-of-service",
  "/cookie-policy",
  "/waitlist",
  "/delete-account",
];
const titles = {
  en: "Terms of Service",
  ro: "Termeni și condiții",
  it: "Termini di servizio",
  de: "Nutzungsbedingungen",
  fr: "Conditions d'utilisation",
  es: "Términos del servicio",
};
const output = path.join(process.env.TEMP || "/tmp", "wings-i18n");
fs.mkdirSync(output, { recursive: true });
const browser = await chromium.launch({ channel: "msedge", headless: true });
const report = [];
try {
  const context = await browser.newContext({
    reducedMotion: "reduce",
    locale: "en-US",
  });
  const errors = [];
  const meta = [];
  await context.route(/facebook\.com|facebook\.net|fbcdn\.net/, (route) => {
    meta.push(route.request().url());
    return route.abort();
  });
  await context.route(/googletagmanager|google-analytics/, (route) =>
    route.abort(),
  );
  // Email verification must never consume a real token during this test.
  await context.route("https://*.supabase.co/**", (route) =>
    route.fulfill({ status: 400, json: { error: "Test fixture" } }),
  );
  const page = await context.newPage();
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(base + "/en", { waitUntil: "networkidle" });
  for (const language of languages) {
    for (const route of publicPaths) {
      const response = await context.request.get(`${base}/${language}${route}`);
      assert.equal(response.status(), 200, `${language}${route}`);
      const html = await response.text();
      const data = await page.evaluate((markup) => {
        const doc = new DOMParser().parseFromString(markup, "text/html");
        const content = doc.body.cloneNode(true);
        content
          .querySelectorAll("script,style")
          .forEach((node) => node.remove());
        return {
          lang: doc.documentElement.lang,
          canonical: doc
            .querySelector('link[rel="canonical"]')
            ?.getAttribute("href"),
          alternate: doc.querySelectorAll('link[rel="alternate"][hreflang]')
            .length,
          h1: doc.querySelector("h1")?.textContent.trim(),
          sections: doc.querySelectorAll('section[id^="section-"]').length,
          toc: [...doc.querySelectorAll("nav#table-of-contents a")].map((a) =>
            a.getAttribute("href"),
          ),
          back: doc.querySelectorAll('section a[href="#table-of-contents"]')
            .length,
          ids: [...doc.querySelectorAll("[id]")].map((node) => node.id),
          text: content.textContent,
          schema: [
            ...doc.querySelectorAll('script[type="application/ld+json"]'),
          ].map((node) => JSON.parse(node.textContent)),
        };
      }, html);
      assert.equal(data.lang, language);
      assert.equal(
        data.canonical,
        `https://www.wingsapp.fit/${language}${route}`,
      );
      assert.equal(data.alternate, 7);
      assert.ok(data.h1);
      assert.equal(
        new Set(data.ids).size,
        data.ids.length,
        "Duplicate anchors",
      );
      if (route === "/terms-of-service") {
        assert.equal(data.h1, titles[language]);
        assert.equal(data.sections, 41);
        assert.equal(data.toc.length, 41);
        assert.equal(data.back, 41);
        for (const href of data.toc)
          assert.ok(data.ids.includes(href.slice(1)));
        assert.ok(
          data.text.includes("POENAR REMUS PERSOANĂ FIZICĂ AUTORIZATĂ"),
        );
        assert.ok(data.text.includes("wings.app@yahoo.com"));
      }
      const dictionary =
        language === "en"
          ? null
          : JSON.parse(fs.readFileSync(`messages/${language}/ui.json`));
      if (!route && dictionary)
        assert.ok(
          data.h1.includes(dictionary["Supercharged by AI."]),
          "Translation must be server-rendered, not just client-side",
        );
      report.push({ language, route: route || "/", h1: data.h1 });
    }
    for (const width of [390, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`${base}/${language}`, { waitUntil: "networkidle" });
      assert.equal(
        await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        ),
        false,
        `${language} width ${width}`,
      );
      await page.screenshot({
        path: path.join(output, `${language}-${width}.png`),
      });
      const links = await page
        .locator("header a[href]")
        .evaluateAll((nodes) => nodes.map((a) => a.getAttribute("href")));
      assert.ok(links.some((link) => link === `/${language}/pricing`));
      assert.equal(meta.length, 0, "Meta loaded without consent");
    }
  }
  const redirect = await context.request.get(base + "/", {
    maxRedirects: 0,
    headers: { "x-vercel-ip-country": "IT" },
  });
  assert.equal(redirect.status(), 307);
  assert.equal(new URL(redirect.headers().location, base).pathname, "/it");
  assert.match(redirect.headers()["cache-control"], /no-store/);
  await page.goto(base + "/ro/pricing?source=fixture#plans", {
    waitUntil: "networkidle",
  });
  const select = page.locator("main .wings-language-switcher select").first();
  await select.selectOption("it");
  await page.waitForURL("**/it/pricing?source=fixture#plans");
  assert.ok(
    (await context.cookies()).some(
      (cookie) => cookie.name === "wings-language" && cookie.value === "it",
    ),
  );
  const saved = await context.request.get(base + "/pricing", {
    maxRedirects: 0,
    headers: { "x-vercel-ip-country": "RO" },
  });
  assert.equal(new URL(saved.headers().location, base).pathname, "/it/pricing");
  const ro = JSON.parse(fs.readFileSync("messages/ro/ui.json", "utf8"));
  await context.route("**/api/waitlist-signup", (route) =>
    route.fulfill({ json: { message: "Fixture accepted" } }),
  );
  await context.route("**/api/waitlist-count", (route) =>
    route.fulfill({ json: { count: 325 } }),
  );
  await page.goto(base + "/ro/waitlist", { waitUntil: "networkidle" });
  const form = page.locator("form");
  await form
    .getByRole("button", { name: ro["Join the waitlist"], exact: true })
    .click();
  await page.getByText(ro["Full name is required."], { exact: true }).waitFor();
  await form.locator('input[type="text"]').nth(0).fill("Support Visitor");
  await form.locator('input[type="email"]').fill("fixture@example.invalid");
  await form
    .getByRole("button", { name: ro["Personal Trainer"], exact: true })
    .click();
  await form.locator('input[type="text"]').nth(1).fill("Romania");
  await form.locator("select").selectOption("instagram");
  await form.getByRole("checkbox").first().check();
  await form
    .getByRole("button", { name: ro["Join the waitlist"], exact: true })
    .click();
  await page
    .getByRole("heading", { level: 1 })
    .filter({ hasText: ro["You're on the list!"] })
    .waitFor();
  assert.ok(
    (await page.locator("h1").innerText()).includes("Support"),
    "Never translate a person's name",
  );
  assert.equal(
    meta.length,
    0,
    "Newsletter signup is not marketing-cookie consent",
  );
  for (const language of languages) {
    const reset = await context.request.get(
      `${base}/${language}/reset-password?token_hash=fixture%2Btoken&type=recovery`,
      { maxRedirects: 0 },
    );
    assert.equal(reset.status(), 200);
    assert.ok((await reset.text()).includes("noindex"));
  }
  const plainReset = await context.request.get(
    `${base}/reset-password?token_hash=fixture%2Btoken&type=recovery`,
    { maxRedirects: 0 },
  );
  assert.equal(plainReset.status(), 200, "Legacy token link must not redirect");
  const missing = await context.request.get(`${base}/ro/does-not-exist`);
  assert.equal(missing.status(), 404);
  const sitemap = await (
    await context.request.get(base + "/sitemap.xml")
  ).text();
  for (const language of languages)
    assert.ok(sitemap.includes(`https://www.wingsapp.fit/${language}/pricing`));
  assert.ok(
    !sitemap.includes("/login") && !sitemap.includes("/trainer/billing"),
  );
  assert.deepEqual(errors, []);
  console.log(
    JSON.stringify(
      {
        publicRoutesChecked: report.length,
        layouts: 12,
        noPreConsentMetaRequests: meta.length === 0,
        tokenLinksPreserved: true,
        manualLanguageRemembered: true,
        localizedWaitlistValidated: true,
        screenshots: output,
        errors,
      },
      null,
      2,
    ),
  );
  await context.close();
} finally {
  await browser.close();
}
