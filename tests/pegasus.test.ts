import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { siteLanguages } from "../lib/site-language.ts";
import { faqs } from "../lib/faqs.ts";
import { extras } from "../components/pegasus/extras.ts";
import { copy } from "../components/pegasus/copy.ts";
import { coachingTour } from "../components/pegasus/coachingTour.ts";

import { coachExamplePath, roleCopy, tourScenes, trainerScreens } from "../components/pegasus/roleTour.ts";

const stories = ["workout", "nutrition", "progress", "chat", "languages"];

test("Pegasus has local video, poster and caption assets", () => {
  assert.ok(existsSync("public/pegasus/hero.webp"));
  for (const clip of ["coach", ...stories]) {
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

test("the trainer tour covers the website, client intake, programming and follow-up", () => {
  for (const locale of siteLanguages) {
    const t = coachingTour[locale];
    assert.equal(new Set(t.steps.map(([name]) => name)).size, 4);
    for (const step of t.steps) assert.ok(step.every(text => text.trim()));
    assert.match(t.steps[1][3], /Mara/);
    assert.match(t.steps[2][3], /PDF/);
    assert.match(t.report[1], /40 kg/);
    const roles = copy[locale].tools;
    assert.match(roles[0], /Wings Athlete.*Starter.*Pro/);
    assert.match(roles[1], /Wings Free.*\b2\b/);
  }
  assert.ok(existsSync("public/coach-backgrounds/pexels-6389886/828.webp"));
  assert.deepEqual(coachingTour.ro.steps.map(([tab]) => tab), ["Site", "Clienți", "Plan", "Progres"]);
  assert.deepEqual(coachingTour.en.steps.map(([tab]) => tab), ["Website", "Clients", "Plan", "Progress"]);
});

test("each role has its own localized tour with Android screens, labels and matching clips", () => {
  assert.equal(new Set(tourScenes.map(scene => scene.id)).size, tourScenes.length);
  assert.deepEqual(roleCopy.ro.roles, ["Antrenor", "Mod Sportiv", "Client"]);
  assert.deepEqual(roleCopy.en.roles, ["Coach", "Athlete Mode", "Client"]);
  for (const lang of siteLanguages) {
    const tour = roleCopy[lang];
    assert.match(copy[lang].stories[0][2], /Starter.*Pro/);
    assert.equal(new Set(tour.roles).size, 3);
    for (const [role, hint] of tour.hints.entries()) {
      assert.ok(hint.trim());
      const scenes = tourScenes.filter(scene => scene.role === role);
      assert.ok(scenes.length >= 3);
      const labels = new Set<string>();
      for (const { id, clip, text } of scenes) {
        const words = typeof text === "number" ? copy[lang].stories[text] : tour[text];
        assert.ok(words.every(word => word.trim()));
        labels.add(words[0]);
        assert.ok(existsSync(`public/pegasus/${clip}.mp4`));
        const shot = readFileSync(`public/pegasus/${lang}/${id}.webp`);
        assert.equal(shot.toString("ascii", 8, 12), "WEBP");
        assert.ok(shot.length > 10000);
      }
      assert.equal(labels.size, scenes.length);
    }
  }
});

test("coach tour starts on the dashboard and includes the import and payment screens", () => {
  const trainer = tourScenes.filter(scene => scene.role === 0);
  assert.deepEqual(trainer.map(scene => scene.text),
    ["dashboard","schedule","pdf","stripe","website","messages","clients","plans","requests"]);
  for (const locale of siteLanguages) {
    const t = roleCopy[locale];
    assert.match(t.pdf.join(" "), /PDF/);
    assert.match(t.stripe[2], /Stripe/);
    assert.match(t.messages[2], /Starter.*Pro/);
    assert.ok(t.exampleLink.includes("Alex"));
    assert.equal(coachExamplePath(locale), "/coach/preview/example/" + locale);
    assert.equal(t.pdfTabs.length, trainerScreens["trainer-pdf"].length);
    assert.equal(t.stripeTabs.length, trainerScreens["trainer-stripe"].length);
    for (const names of Object.values(trainerScreens)) {
      const images = names.map(name => readFileSync(`public/pegasus/${locale}/${name}.webp`));
      assert.ok(images.every(image => image.toString("ascii", 8, 12) === "WEBP" && image.length > 10000));
      assert.equal(new Set(images.map(image => image.toString("base64"))).size, names.length);
    }
  }
});

test("athlete tour opens on the personal dashboard and ends with the Pegasus conversation", () => {
  const athlete = tourScenes.filter(scene => scene.role === 1);
  assert.deepEqual(athlete.map(scene => scene.id), [
    "athlete-dashboard", "workout", "nutrition", "athlete-progress", "athlete-chat",
  ]);
  assert.equal(athlete[0].text, "athleteDashboard");
  assert.equal(athlete.at(-1)?.text, "athleteChat");
  assert.equal(roleCopy.ro.athleteDashboard[0], "Dashboard");
  assert.equal(roleCopy.ro.athleteChat[0], "Chat cu Pegasus");
  for (const locale of siteLanguages) {
    const tour = roleCopy[locale];
    assert.match(tour.athleteChat[0], /Pegasus/);
    const screen = (id: string) => readFileSync(`public/pegasus/${locale}/${id}.webp`);
    for (const [personal, trainer, client] of [
      ["athlete-dashboard", "trainer-dashboard", "client-today"],
      ["athlete-chat", "trainer-chat", "chat"],
    ]) {
      const shot = screen(personal);
      assert.ok(!shot.equals(screen(trainer)) && !shot.equals(screen(client)));
    }
  }
});

test("the exercise demos shared by the athlete and client tours are animated", () => {
  const exercises = readFileSync("public/pegasus/exercise-previews.webp");
  assert.equal(exercises.toString("ascii", 8, 12), "WEBP");
  assert.ok(exercises.includes("ANIM") && exercises.includes("ANMF"));
});

test("client tour separates the assigned week and menu from self-training", () => {
  const client = tourScenes.filter(scene => scene.role === 2);
  assert.deepEqual(client.map(scene => scene.id), [
    "client-today", "client-week", "client-nutrition", "progress", "chat", "languages",
  ]);
  assert.equal(roleCopy.ro.week[0], "Săptămână");
  assert.equal(roleCopy.ro.meals[0], "Nutriție");
  for (const locale of siteLanguages) {
    const readShot = (key: string) => readFileSync(`public/pegasus/${locale}/${key}.webp`);
    assert.ok(!readShot("client-week").equals(readShot("client-today")));
    assert.ok(!readShot("client-week").equals(readShot("workout")));
    assert.ok(!readShot("client-nutrition").equals(readShot("nutrition")));
  }
});
