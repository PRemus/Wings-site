import assert from "node:assert/strict";
import { test } from "node:test";
import { intakeText } from "../lib/coach-intake-copy.ts";
import { restoreDraft, serializeDraft } from "../lib/coach-intake-draft.ts";
import { intakePresets, readIntakeForm, validateIntakeAnswers, withCoreIntakeForm } from "../lib/coach-intake-schema.ts";

test("the public website accepts reordered core questions and keeps their keys in submission validation", () => {
  const t = intakeText("ro");
  const form = withCoreIntakeForm(intakePresets(t), t, true);
  form.questions.reverse();
  const goal = form.questions.find(question => question.core_key === "goal")!;
  goal.label = "Ce vrei să obții?";
  const visible = readIntakeForm(form)!;
  assert.equal(visible.questions[0].core_key, "current_weight_kg");
  const values = { age: 31, height_cm: 175.5, current_weight_kg: 80.4, training_days_per_week: 3 };
  const result = validateIntakeAnswers(visible, Object.fromEntries(visible.questions.filter(q => q.required)
    .map(q => [q.id, q.options?.[0] ?? values[q.core_key as keyof typeof values]])));
  assert.deepEqual(result.issues, []);
  assert.deepEqual(result.answers.find(answer => answer.question_id === goal.id), {
    question_id: goal.id, label: goal.label, type: "single_choice", value: goal.options![0],
    core_key: "goal", core_value: "lose_fat",
  });
  assert.equal(result.answers.find(answer => answer.core_key === "height_cm")?.core_value, 175.5);
  assert.ok(readIntakeForm(intakePresets(t)));
});

test("reloading a changed questionnaire keeps matching answers only and requires a fresh confirmation", () => {
  const [same, renamed, removed, changed] = intakePresets(intakeText("ro")).questions;
  const empty = { contact: { name: "", email: "", phone: "", consent: false }, answers: {}, selectedPackage: "" };
  const draft = { ...empty, contact: { ...empty.contact, name: "Guest", consent: true },
    answers: { [same.id]: same.options![0], [renamed.id]: renamed.options![0], [removed.id]: 3, [changed.id]: "Private" } };
  const questions = [same, renamed, removed, changed];
  const raw = serializeDraft(draft, "", questions, 1);
  assert.deepEqual(restoreDraft(raw, questions, [], empty, 1), draft);
  const updated = [{ ...renamed, label: "New question?" }, { ...changed, sensitive: !changed.sensitive }, same];
  assert.deepEqual(restoreDraft(raw, updated, [], empty, 2), {
    ...empty, contact: { ...empty.contact, name: "Guest" }, answers: { [same.id]: same.options![0] },
  });
  assert.deepEqual(restoreDraft("invalid", updated, [], empty, 2), empty);
});

test("a coach can remove defaults and make the remaining questions optional", () => {
  const t = intakeText("ro");
  const form = withCoreIntakeForm(intakePresets(t), t);
  form.questions = [{ ...form.questions[0], required: false }];
  const published = readIntakeForm(form)!;
  assert.equal(published.questions.length, 1);
  assert.deepEqual(validateIntakeAnswers(published, {}).issues, []);
  assert.equal(validateIntakeAnswers(published, { [published.questions[0].id]: "invalid" }).issues.length, 1);
});
