import assert from "node:assert/strict";
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
const base = process.env.PREVIEW_URL || "http://localhost:3000";
const browser = await chromium.launch({ channel: "msedge", headless: true });
try {
  const context = await browser.newContext();
  await context.route(
    /facebook\.com|facebook\.net|google-analytics|googletagmanager/,
    (route) => route.abort(),
  );
  const page = await context.newPage();
  const errors = [];
  let documents = 0;
  page.on("request", (request) => {
    if (request.isNavigationRequest() && request.frame() === page.mainFrame())
      documents++;
  });
  page.on("pageerror", (error) => errors.push(error.message));
  for (const locale of ["en", "ro", "it", "de", "fr", "es"]) {
    for (const [selector, destination] of [
      [".nav-download", "/pricing"],
      ['.hero-cta-row a[href$="/pricing"]', "/pricing"],
      [".nav-login", "/login?redirect=/trainer/billing"],
    ]) {
      await page.goto(`${base}/${locale}`, { waitUntil: "networkidle" });
      const before = documents;
      await page.locator(selector).click();
      await page.waitForURL(`${base}/${locale}${destination}`);
      await page
        .locator(
          destination.startsWith("/pricing")
            ? "#pricing-free-plan"
            : 'input[type="email"]',
        )
        .waitFor();
      assert.equal(await page.locator("html").getAttribute("lang"), locale);
      assert.equal(
        documents,
        before + 1,
        "Account entry should reload the document",
      );
    }
  }
  assert.deepEqual(errors, []);
  console.log(
    "PASS: free-trial and trainer-login navigation in all six languages; no page errors.",
  );
} finally {
  await browser.close();
}
