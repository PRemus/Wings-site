import assert from "node:assert/strict";
import { test } from "node:test";
import { intakeText } from "../lib/coach-intake-copy.ts";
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
