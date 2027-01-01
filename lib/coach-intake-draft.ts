import type { IntakePackage, IntakeQuestion, IntakeValue } from "./coach-intake-schema";

type Contact = { name: string; email: string; phone: string; consent: boolean };
export type Draft = { contact: Contact; answers: Record<string, IntakeValue>; selectedPackage: string };
export const contactFields = [
  ["name", "text", "name", 100], ["email", "email", "email", 254], ["phone", "tel", "tel", 64],
] as const;

function isIntakeValue(value: unknown): value is IntakeValue {
  return typeof value === "string" || (typeof value === "number" && Number.isFinite(value)) ||
    (Array.isArray(value) && value.every((item) => typeof item === "string"));
}

// An edited question may keep its ID. Never reuse an answer under a different prompt.
function prompt(question: IntakeQuestion) {
  return JSON.stringify([question.label, question.type, question.options, question.help, question.sensitive, question.core_key]);
}

export function serializeDraft(draft: Draft, entryPackage: string, questions: IntakeQuestion[], intakeRevision?: number) {
  const prompts = Object.fromEntries(questions.map((question) => [question.id, prompt(question)]));
  return JSON.stringify({ ...draft, entryPackage, intakeRevision, prompts });
}

export function restoreDraft(raw: string | null, questions: IntakeQuestion[], packages: IntakePackage[], initial: Draft, intakeRevision?: number): Draft {
  if (!raw) return initial;
  try {
    const saved = JSON.parse(raw);
    if (!saved) return initial;
    const contact = Object.fromEntries(contactFields.map(([field, , , max]) =>
      [field, typeof saved.contact?.[field] === "string" ? saved.contact[field].slice(0, max) : ""]));
    const answers = Object.fromEntries(questions.flatMap((question) => {
      const value = saved.answers?.[question.id];
      return saved.prompts?.[question.id] === prompt(question) && isIntakeValue(value) ? [[question.id, value]] : [];
    }));
    return {
      contact: { name: contact.name, email: contact.email, phone: contact.phone,
        consent: saved.intakeRevision === intakeRevision && saved.contact?.consent === true },
      answers,
      selectedPackage: saved.entryPackage === initial.selectedPackage &&
        (saved.selectedPackage === "" || packages.some(({ id }) => id === saved.selectedPackage))
        ? saved.selectedPackage : initial.selectedPackage,
    };
  } catch { return initial; }
}
