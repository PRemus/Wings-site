import assert from "node:assert/strict";
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
const base = process.env.PREVIEW_URL || "http://localhost:3000";
const browser = await chromium.launch({ channel: "msedge", headless: true });

// Reproduce the text-node replacement performed by Google Translate, not its API.
async function translateDom(page) {
  const count = await page.evaluate(() => {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (
        node.textContent.trim() &&
        !node.parentElement.closest("script,style,svg,select,textarea,font")
      ) nodes.push(node);
    }
    for (const node of nodes) {
      const outer = document.createElement("font");
      const inner = document.createElement("font");
      inner.textContent = node.textContent;
      outer.appendChild(inner);
      node.replaceWith(outer);
    }
    return nodes.length;
  });
  assert.ok(count > 0, "The test must actually replace React text nodes");
}

try {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  await context.route(/facebook\.com|facebook\.net|googletagmanager|google-analytics/, (route) => route.abort());
  await context.route("https://*.supabase.co/**", (route) =>
    route.fulfill({ status: 400, json: { error: "Offline test fixture" } }),
  );
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));

  for (const locale of ["en", "ro", "it", "de", "fr", "es"]) {
    for (const route of ["/pricing", "/login", "/reset-password", "/support"]) {
      const response = await context.request.get(`${base}/${locale}${route}`);
      assert.equal(response.status(), 200);
      assert.match(await response.text(), new RegExp(`<html[^>]+lang="${locale}"`));
    }
  }
  // Routes outside [locale] still receive a valid server-rendered language.
  for (const route of ["/login", "/reset-password", "/trainer/connect/return"]) {
    const response = await context.request.get(base + route, {
      headers: { "Accept-Language": "ro-RO,ro;q=0.9" },
    });
    assert.equal(response.status(), 200);
    assert.match(await response.text(), /<html[^>]+lang="ro"/);
  }

  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(base + "/ro/pricing", { waitUntil: "networkidle" });
    assert.equal(await page.locator("html").getAttribute("lang"), "ro");
    assert.equal(await page.evaluate(() => window.__wingsDomPatchInstalled), true);

    const nativeChecks = await page.evaluate(() => {
      const parent = document.createElement("div");
      const stale = document.createTextNode("detached by translation");
      const inserted = document.createElement("span");
      const removalSkipped = parent.removeChild(stale) === stale;
      const insertionSkipped = parent.insertBefore(inserted, stale) === inserted && inserted.parentNode === null;
      const appended = parent.insertBefore(inserted, null) === inserted && inserted.parentNode === parent;
      const removed = parent.removeChild(inserted) === inserted && inserted.parentNode === null;
      let nativeErrorPreserved = false;
      try { parent.insertBefore(parent, null); } catch (error) {
        nativeErrorPreserved = error.name === "HierarchyRequestError";
      }
      return { removalSkipped, insertionSkipped, appended, removed, nativeErrorPreserved };
    });
    assert.ok(Object.values(nativeChecks).every(Boolean));

    await translateDom(page);
    // Click a paid plan only while logged out: no Checkout or payment is created.
    await page.locator("article button").first().click();
    await page.waitForURL("**/ro/login?redirect=/pricing");
    await page.locator('input[type="email"]').waitFor();
    assert.equal(await page.locator("html").getAttribute("lang"), "ro");

    // Exercise client-side navigation with translated footer text nodes.
    await page.goto(base + "/ro/pricing", { waitUntil: "networkidle" });
    await translateDom(page);
    await page.locator('footer a[href="/ro/support"]').click();
    await page.waitForURL("**/ro/support");
    await page.locator("h1").waitFor();
    assert.equal(await page.locator("html").getAttribute("lang"), "ro");
    await translateDom(page);
    await page.locator('footer a[href="/ro/pricing"]').click();
    await page.waitForURL("**/ro/pricing");
    await page.locator("#pricing-free-plan").waitFor();
  }
  assert.deepEqual(errors, []);
  console.log("PASS: server lang in six locales and legacy routes; DOM mutation guards; translated pricing updates and navigation at desktop/mobile widths; no page errors.");
} finally {
  await browser.close();
}
