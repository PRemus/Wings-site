export const INTAKE_LANGUAGES = ['en', 'ro', 'it', 'de', 'fr', 'es'] as const;
export const INTAKE_TYPES = ['short_text', 'long_text', 'single_choice', 'multi_choice', 'number'] as const;
export const INTAKE_LIMITS = { intro: 500, questions: 15, label: 200, help: 300, options: 12, option: 80,
  short: 200, long: 2000, bytes: 128 * 1024 } as const;
export const INTAKE_DAYS_ID = 'ee850c1c-51f7-453d-8755-1bd1f56b0003';
export const INTAKE_HEALTH_ID = 'ee850c1c-51f7-453d-8755-1bd1f56b0004';
export const CORE_INTAKE_KEYS = ['age', 'sex', 'height_cm', 'current_weight_kg', 'target_weight_kg', 'body_fat_pct',
  'goal', 'secondary_goals', 'experience_level', 'activity_level', 'training_days_per_week', 'injuries',
  'dietary_restrictions', 'medical_notes', 'start_timing'] as const;
export type CoreIntakeKey = typeof CORE_INTAKE_KEYS[number];
export const INTAKE_SENSITIVE_KEYS: readonly CoreIntakeKey[] = ['injuries', 'dietary_restrictions', 'medical_notes'];
export const CORE_INTAKE_CHOICES = {
  sex: ['female', 'male', 'non_binary', 'prefer_not_to_say'],
  goal: ['lose_fat', 'build_muscle', 'recomp', 'strength', 'health', 'other', 'maintain'],
  experience_level: ['beginner', 'under_year', 'one_to_three_years', 'over_three_years', 'some_experience', 'experienced'],
  activity_level: ['sedentary', 'lightly_active', 'moderately_active', 'very_active'],
  start_timing: ['asap', 'two_to_four_weeks', 'browsing'],
} as const;
export const CORE_INTAKE_NUMBERS: Partial<Record<CoreIntakeKey, { min: number; max: number; step: 1 | 'any' }>> = {
  age: { min: 16, max: 120, step: 1 }, height_cm: { min: 100, max: 250, step: 'any' },
  current_weight_kg: { min: 30, max: 350, step: 'any' }, target_weight_kg: { min: 30, max: 350, step: 'any' },
  body_fat_pct: { min: 3, max: 70, step: 'any' }, training_days_per_week: { min: 1, max: 7, step: 1 },
};

const questionId = (suffix: number) => INTAKE_DAYS_ID.slice(0, -2) + String(suffix).padStart(2, '0');
export const SITE_INTAKE_FIELDS = [
  { key: 'goal', id: questionId(1), type: 'single_choice', required: true, options: ['loseWeight', 'buildMuscle', 'recompose', 'strength', 'health', 'other'] },
  { key: 'experience_level', id: questionId(2), type: 'single_choice', required: true, options: ['beginner', 'underYear', 'oneToThree', 'overThree'] },
  { key: 'training_days_per_week', id: INTAKE_DAYS_ID, type: 'number', required: true },
  { key: 'injuries', id: INTAKE_HEALTH_ID, type: 'long_text', required: false },
  { key: 'start_timing', id: questionId(5), type: 'single_choice', required: true, options: ['asap', 'weeks', 'browsing'] },
  { key: 'age', id: questionId(7), type: 'number', required: true, physical: true },
  { key: 'sex', id: questionId(8), type: 'single_choice', required: true, physical: true, options: ['female', 'male', 'non_binary', 'prefer_not_to_say'] },
  { key: 'height_cm', id: questionId(9), type: 'number', required: true, physical: true },
  { key: 'current_weight_kg', id: questionId(10), type: 'number', required: true, physical: true },
] as const;
const uuid = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/;
const slug = /^(?=.{3,48}$)[a-z0-9]+(?:-[a-z0-9]+)*$/;

export type IntakeLocale = typeof INTAKE_LANGUAGES[number];
export type IntakeType = typeof INTAKE_TYPES[number];
export type IntakeQuestion = {
  id: string;
  type: IntakeType;
  label: string;
  help?: string;
  options?: string[];
  required: boolean;
  sensitive?: boolean;
  core_key?: CoreIntakeKey;
};
export type IntakeForm = { enabled: boolean; intro_text: string; questions: IntakeQuestion[]; core_version?: 1; physical_data?: boolean };
export type IntakeValue = string | number | string[];
export type IntakeAnswer = { question_id: string; label: string; type: IntakeType; value: IntakeValue | null; sensitive?: boolean;
  core_key?: CoreIntakeKey; core_value?: IntakeValue | null };
export type IntakePackage = { id: string; name: string };
export type IntakeSubmission = {
  slug: string;
  name: string;
  email: string;
  phone: string;
  package_id?: string | null;
  answers: Record<string, IntakeValue>;
  consent: boolean;
  captcha: string;
  website: string;
};
export type IntakeIssue = { field: string; code: 'invalid' | 'required' | 'length' | 'options' | 'duplicate' | 'contact' | 'range' };

function object(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function boundedText(value: unknown, limit: number): value is string {
  return typeof value === 'string' && value.length <= limit && !value.includes('\0');
}

export function intakeLocale(value: unknown): IntakeLocale {
  return INTAKE_LANGUAGES.find((locale) => locale === value) ?? 'en';
}

export function intakeChoice(type: unknown) {
  return type === 'single_choice' || type === 'multi_choice';
}

export function intakePresets(t: (key: string) => string): IntakeForm {
  const id = (index: number) => INTAKE_DAYS_ID.slice(0, -1) + index;
  const choice = (index: number, label: string, options: string[]): IntakeQuestion => ({
    id: id(index), type: 'single_choice', label: t(label), options: options.map((option) => t(option)), required: true,
  });
  return { enabled: true, intro_text: t('intro'), questions: [
    choice(1, 'goal', ['loseWeight', 'buildMuscle', 'recompose', 'strength', 'health', 'other']),
    choice(2, 'experience', ['beginner', 'underYear', 'oneToThree', 'overThree']),
    { id: INTAKE_DAYS_ID, type: 'number', label: t('days'), help: t('daysHelp'), required: true },
    { id: INTAKE_HEALTH_ID, type: 'long_text', label: t('injuries'), help: t('sensitiveHelp'), required: false, sensitive: true },
    choice(5, 'start', ['asap', 'weeks', 'browsing']),
    { id: id(6), type: 'long_text', label: t('anythingElse'), required: false },
  ] };
}

function canonicalSiteChoice(field: typeof SITE_INTAKE_FIELDS[number], value: string) {
  if (!('options' in field)) return undefined;
  const label = value.trim().toLowerCase();
  const index = field.options.findIndex(key => INTAKE_LANGUAGES.some(language =>
    intakeText(language)(key).toLowerCase() === label));
  return CORE_INTAKE_CHOICES[field.key][index];
}

export function withCoreIntakeForm(form: IntakeForm, t: (key: string) => string,
  physical = form.physical_data === true, customId?: () => string): IntakeForm {
  const legacy = intakePresets(t);
  const sources = [...form.questions];
  const required = SITE_INTAKE_FIELDS.filter(field => !('physical' in field) || physical);
  const questions = sources.flatMap(question => {
    const field = SITE_INTAKE_FIELDS.find(item => item.id === question.id);
    if (!field) return [question];
    if (!question.core_key && customId && (question.type !== field.type || ('options' in field &&
      (question.options?.length !== field.options.length ||
        question.options.some((option, index) => canonicalSiteChoice(field, option) !== CORE_INTAKE_CHOICES[field.key][index]))))) {
      return [{ ...question, id: customId() }];
    }
    if ('physical' in field && !physical) return [];
    return [{ ...question, core_key: field.key, type: field.type, required: field.required,
      options: 'options' in field ? (question.core_key ? question.options : field.options.map(t)) : undefined,
      sensitive: field.key === 'injuries' }];
  });
  for (const field of required) {
    if (form.core_version && field.key === 'injuries') continue;
    if (questions.some(question => question.id === field.id)) continue;
    questions.push({
      ...(legacy.questions.find(question => question.id === field.id) ?? { label: t(field.key) }),
      id: field.id, core_key: field.key, type: field.type, required: field.required,
      ...('options' in field ? { options: field.options.map(t) } : {}),
      ...(field.key === 'injuries' ? { sensitive: true } : {}),
    });
  }
  return { ...form, core_version: 1, physical_data: physical, questions };
}

export function validateIntakeForm(value: unknown): IntakeIssue[] {
  if (!object(value)) return [{ field: 'form', code: 'invalid' }];
  const issues: IntakeIssue[] = [];
  if (typeof value.enabled !== 'boolean') issues.push({ field: 'enabled', code: 'invalid' });
  if (!boundedText(value.intro_text, INTAKE_LIMITS.intro)) issues.push({ field: 'intro_text', code: 'length' });
  const questions = value.questions;
  if (!Array.isArray(questions) || questions.length > INTAKE_LIMITS.questions) {
    return [...issues, { field: 'questions', code: 'length' }];
  }
  if (value.enabled && !questions.length) issues.push({ field: 'questions', code: 'required' });
  if ((value.core_version !== undefined && value.core_version !== 1) ||
    (value.core_version === 1 && typeof value.physical_data !== 'boolean')) issues.push({ field: 'form', code: 'invalid' });
  if (value.core_version === 1 && SITE_INTAKE_FIELDS.some(field =>
    field.required && (!('physical' in field) || value.physical_data) && !questions.some(q => q?.id === field.id && q.core_key === field.key))) {
    issues.push({ field: 'questions', code: 'required' });
  }

  const ids = new Set<string>();
  questions.forEach((question, index) => {
    const key = 'questions.' + index;
    if (!object(question) || typeof question.id !== 'string' || !uuid.test(question.id) || ids.has(question.id) ||
      !INTAKE_TYPES.some((type) => type === question.type) || typeof question.required !== 'boolean' ||
      (question.sensitive !== undefined && typeof question.sensitive !== 'boolean')) {
      issues.push({ field: key, code: 'invalid' });
      return;
    }
    ids.add(question.id);
    const field = SITE_INTAKE_FIELDS.find(item => item.id === question.id);
    if ((question.core_key !== undefined || (value.core_version === 1 && field)) &&
      (value.core_version !== 1 || !field || field.key !== question.core_key ||
        question.type !== field.type || question.required !== field.required ||
        ('physical' in field && !value.physical_data) || (field.key === 'injuries' && question.sensitive !== true) ||
        ('options' in field && (!Array.isArray(question.options) || question.options.length !== field.options.length ||
          question.options.some((option, index) => typeof option !== 'string' ||
            canonicalSiteChoice(field, option) !== CORE_INTAKE_CHOICES[field.key][index]))))) {
      issues.push({ field: key, code: 'invalid' });
    }
    if (!boundedText(question.label, INTAKE_LIMITS.label)) issues.push({ field: key + '.label', code: 'length' });
    else if (!question.label.trim()) issues.push({ field: key + '.label', code: 'required' });
    if (question.help !== undefined && !boundedText(question.help, INTAKE_LIMITS.help)) {
      issues.push({ field: key + '.help', code: 'length' });
    }
    if (intakeChoice(question.type)) {
      const options = question.options;
      if (!Array.isArray(options) || options.length < 2 || options.length > INTAKE_LIMITS.options ||
        !options.every((option) => boundedText(option, INTAKE_LIMITS.option) && option.trim())) {
        issues.push({ field: key + '.options', code: 'options' });
      } else if (new Set(options.map((option: string) => option.trim().toLowerCase())).size !== options.length) {
        issues.push({ field: key + '.options', code: 'duplicate' });
      }
    } else if (question.options !== undefined) issues.push({ field: key, code: 'invalid' });
  });
  return issues;
}

export function readIntakeForm(value: unknown): IntakeForm | undefined {
  if (validateIntakeForm(value).length) return;
  const { enabled, intro_text, questions, core_version, physical_data } = value as IntakeForm;
  return { enabled, intro_text: intro_text.trim(), ...(core_version ? { core_version, physical_data } : {}), questions: questions.map((question) => ({
    id: question.id, type: question.type, label: question.label.trim(), required: question.required,
    ...(question.core_key ? { core_key: question.core_key } : {}),
    ...(question.help?.trim() ? { help: question.help.trim() } : {}),
    ...(question.options ? { options: question.options.map((option) => option.trim()) } : {}),
    ...(question.sensitive ? { sensitive: true } : {}),
  })) };
}

const dialCodes: Record<string, string> = { RO: '40', MD: '373', IT: '39', DE: '49', FR: '33', ES: '34',
  GB: '44', US: '1', CA: '1', AT: '43', CH: '41', BE: '32', NL: '31', PT: '351', PL: '48' };

export function normalizeIntakePhone(value: string, country?: string): string | null {
  const text = value.trim();
  if (!/^\+?[\d\s().-]+$/.test(text)) return null;
  const digits = text.replace(/\D/g, '');
  const international = text.startsWith('+') || digits.startsWith('00');
  const number = !text.startsWith('+') && digits.startsWith('00') ? digits.slice(2) : digits;
  if (number.length < 7 || number.length > 15 || (international && number.startsWith('0'))) return null;
  if (international) return '+' + number;
  const code = country && Object.hasOwn(dialCodes, country) ? dialCodes[country] : undefined;
  if (!code) return number;
  if (code === '1' && number.length === 11 && number.startsWith('1')) return '+' + number;
  const national = code === '39' ? number : number.replace(/^0/, '');
  return code.length + national.length <= 15 ? '+' + code + national : null;
}

export function validateIntakeContact(input: Pick<IntakeSubmission, 'name' | 'email' | 'phone' | 'consent'>, country?: string) {
  const issues: IntakeIssue[] = [];
  const name = input.name.trim().replace(/\s+/g, ' ');
  const email = input.email.trim().toLowerCase();
  const phone = input.phone.trim() ? normalizeIntakePhone(input.phone, country) : null;
  if (name.length < 2 || name.length > 100) issues.push({ field: 'name', code: 'length' });
  if (email && (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) issues.push({ field: 'email', code: 'invalid' });
  if (input.phone.trim() && !phone) issues.push({ field: 'phone', code: 'invalid' });
  if (!email) issues.push({ field: 'email', code: 'contact' });
  if (!input.consent) issues.push({ field: 'consent', code: 'required' });
  return { issues, name, email: email || null, phone };
}

export function readIntakeSubmission(value: unknown): IntakeSubmission | undefined {
  if (!object(value) || typeof value.slug !== 'string' || !slug.test(value.slug) ||
    !boundedText(value.name, 400) || !boundedText(value.email, 512) || !boundedText(value.phone, 128) ||
    !boundedText(value.captcha, 2048) || !boundedText(value.website, 500) || typeof value.consent !== 'boolean' ||
    (value.package_id != null && (typeof value.package_id !== 'string' || !uuid.test(value.package_id))) ||
    !object(value.answers)) return;
  const answers = Object.entries(value.answers);
  if (answers.length > INTAKE_LIMITS.questions || !answers.every(([key, answer]) => uuid.test(key) &&
    (typeof answer === 'number' || boundedText(answer, 8000) ||
      (Array.isArray(answer) && answer.length <= INTAKE_LIMITS.options &&
       answer.every((option) => boundedText(option, INTAKE_LIMITS.option)))))) return;
  return value as IntakeSubmission;
}

export function intakeNumberLimits(id: string) {
  const key = SITE_INTAKE_FIELDS.find(field => field.id === id)?.key;
  return (key ? CORE_INTAKE_NUMBERS[key] : undefined) ?? { min: -1_000_000_000, max: 1_000_000_000, step: 'any' as const };
}

export function validateIntakeAnswer(question: IntakeQuestion, input: unknown): { value?: IntakeValue; code?: IntakeIssue['code'] } {
  const value = typeof input === 'string' ? input.trim() : input;
  if (value == null || value === '' || (Array.isArray(value) && !value.length)) {
    return question.required ? { code: 'required' } : {};
  }
  if (question.type === 'number') {
    const { min, max, step } = intakeNumberLimits(question.id);
    const number = typeof value === 'string' && /^[+-]?\d+(?:[.,]\d+)?$/.test(value) ? Number(value.replace(',', '.')) : value;
    return typeof number === 'number' && Number.isFinite(number) && number >= min && number <= max &&
      (step === 'any' || Number.isInteger(number)) ? { value: number } : { code: 'range' };
  }
  if (question.type === 'multi_choice') {
    return Array.isArray(value) && new Set(value).size === value.length &&
      value.every((option) => question.options?.includes(option)) ? { value } : { code: 'invalid' };
  }
  if (typeof value !== 'string') return { code: 'invalid' };
  if (question.type === 'single_choice') return question.options?.includes(value) ? { value } : { code: 'invalid' };
  return boundedText(value, question.type === 'short_text' ? INTAKE_LIMITS.short : INTAKE_LIMITS.long) ? { value } : { code: 'length' };
}

export function validateIntakeAnswers(form: IntakeForm, input: Record<string, IntakeValue>) {
  const answers: IntakeAnswer[] = [];
  const issues: IntakeIssue[] = [];
  if (Object.keys(input).some((id) => !form.questions.some((question) => question.id === id))) {
    issues.push({ field: 'answers', code: 'invalid' });
  }
  for (const question of form.questions) {
    const { value, code } = validateIntakeAnswer(question, input[question.id]);
    if (code) issues.push({ field: question.id, code });
    else {
      const field = SITE_INTAKE_FIELDS.find(field => field.id === question.id && field.type === question.type);
      const choice = field && typeof value === 'string' ? canonicalSiteChoice(field, value) : undefined;
      const legacy = !form.core_version && field && !('physical' in field) &&
        (('options' in field && choice !== undefined) || !('options' in field));
      const key = question.core_key ?? (legacy ? field.key : undefined);
      const canonical = choice ?? value;
      answers.push({ question_id: question.id, label: question.label, type: question.type, value: value ?? null,
        ...(question.sensitive && { sensitive: true }), ...(key && { core_key: key, core_value: canonical ?? null }) });
    }
  }
  return { answers, issues };
}
import { intakeText } from './coach-intake-copy.ts';

