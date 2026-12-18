import assert from "node:assert/strict";
import { test } from "node:test";
import { coachAccent, coachContactHref, coachSlug, displayCoachPrice, mediaHref } from "../lib/coach-website.ts";

test("validates coaching contacts and rejects credentialed, foreign and executable URLs", () => {
  assert.equal(coachContactHref("instagram", "https://www.instagram.com/coach/"), "https://www.instagram.com/coach/");
  assert.equal(coachContactHref("instagram", "https://www.instagram.com/coach/?igsh=abc&utm_source=qr#bio"), "https://www.instagram.com/coach/");
  assert.equal(coachContactHref("whatsapp", "+40700101010"), "https://wa.me/40700101010");
  assert.equal(coachContactHref("email", "team+coach@example.com"), "mailto:team+coach@example.com");
  for (const url of ["https://instagram.com.evil.example/", "https://example.net@instagram.com/", "http://instagram.com/coach/", "javascript:alert(1)"]) {
    assert.equal(coachContactHref("instagram", url), null);
  }
  assert.equal(coachContactHref("website", "https://example.com:99999/"), null);
  assert.equal(coachContactHref("email", "team@example.com?bcc=other@example.com"), null);
});

test("each opaque media ID routes only to the intended current scope", () => {
  const id = "724dc43b-2c2d-44e6-9736-6b50f5913117";
  assert.equal(mediaHref(id), "/coach/media/" + id);
  assert.equal(mediaHref(id, true), "/coach/preview/media/" + id);
  assert.equal(mediaHref("https://example.com/private.jpg"), null);
  assert.equal(coachSlug.test("coach--name"), false);
});

test("prices are formatted from public minor units and hidden amounts remain unavailable", () => {
  const offer = { name: "Coaching", services: [] };
  assert.equal(displayCoachPrice(offer, "ro"), null);
  assert.match(displayCoachPrice({ ...offer, currency: "EUR", priceAmount: 5625 }, "ro")!, /56,25/);
  assert.equal(displayCoachPrice({ ...offer, currency: "EUR", priceAmount: -2 }, "en"), null);
});

test("coach-selected CTA colors have an accessible foreground and unsafe styles use the default", () => {
  assert.deepEqual(coachAccent("#ffffff"), { color: "#ffffff", ink: "#000000" });
  assert.deepEqual(coachAccent("#101010"), { color: "#101010", ink: "#ffffff" });
  assert.deepEqual(coachAccent("url(https://example.com)"), coachAccent());
});
