import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { siteLanguages } from "../lib/site-language.ts";
import { faqs } from "../lib/faqs.ts";
import { extras } from "../components/pegasus/extras.ts";
import { copy } from "../components/pegasus/copy.ts";

const stories = ["workout", "nutrition", "progress", "chat", "languages"];

test("Pegasus has local video, poster and caption assets", () => {
  for (const clip of ["hero", "coach", ...stories]) {
    for (const ext of ["mp4", "webp"])
      assert.ok(existsSync("public/pegasus/" + clip + "." + ext), clip);
  }
  for (const film of ["coach-film", "wings-film"]) {
    for (const ext of ["mp4", "vtt", "ro.vtt"])
      assert.ok(existsSync("public/pegasus/" + film + "." + ext), film);
  }
  assert.ok(existsSync("public/download/qr.png"));
});

test("each language has all Pegasus screens and distinguishes free access from purchases", () => {
  const faq = faqs.find(({ question }) => question === "What’s free in Wings?")!;
  for (const lang of siteLanguages) {
    assert.equal(copy[lang].stories.length, stories.length);
    for (const name of [...stories, "voice", "video"]) {
      const file = "public/pegasus/" + lang + "/" + name + ".webp";
      assert.ok(existsSync(file), file);
    }
    const ui = JSON.parse(readFileSync("messages/" + lang + "/ui.json", "utf8"));
    assert.match(ui["Up to 2 active clients free, with no time limit"], /\b2\b/);
    assert.ok(ui["First payment at checkout, then monthly."]);
    assert.match(ui[faq.answer], /\b2\b.*\b7\b/);
    assert.match(extras[lang].access, /\b7\b/);
    assert.doesNotMatch(JSON.stringify([extras[lang], copy[lang], ui[faq.answer]]), /\b14\b/);
  }
  assert.match(extras.ro.access, /7 zile.*fără card/);
  assert.match(extras.en.access, /7 days.*without a card/);
});
