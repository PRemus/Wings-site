"use client";

import Link from "next/link";
import Image from "next/image";
import Script from "next/script";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { INTAKE_DAYS_ID, INTAKE_LIMITS, intakeChoice, intakeNumberLimits, validateIntakeAnswer, validateIntakeAnswers,
  validateIntakeContact, type IntakeForm, type IntakeIssue, type IntakeLocale, type IntakePackage,
  type IntakeQuestion, type IntakeValue } from "@/lib/coach-intake-schema";
import { intakeText } from "@/lib/coach-intake-copy";
import styles from "./intake.module.css";

type Turnstile = {
  render: (node: HTMLElement, options: Record<string, unknown>) => string;
  execute: (widget: string) => void;
  reset: (widget: string) => void;
  remove: (widget: string) => void;
};
type CaptchaRequest = { resolve: (token: string) => void; reject: () => void };
const turnstile = () => (window as Window & { turnstile?: Turnstile }).turnstile;

function useIntakeCaptcha(siteKey?: string) {
  const element = useRef<HTMLDivElement>(null);
  const widget = useRef<string | null>(null);
  const pending = useRef<CaptchaRequest | null>(null);
  const [failed, setFailed] = useState(false);
  const finish = useCallback((token?: string) => {
    const request = pending.current;
    pending.current = null;
    if (token) request?.resolve(token);
    else request?.reject();
  }, []);
  const render = useCallback(() => {
    const api = turnstile();
    if (!api || !siteKey || !element.current || widget.current !== null) return;
    try {
      widget.current = api.render(element.current, { sitekey: siteKey, action: "coach_intake", execution: "execute",
        appearance: "interaction-only", callback: finish, "error-callback": () => finish(),
        "expired-callback": () => finish(), "timeout-callback": () => finish() });
    } catch { setFailed(true); }
  }, [siteKey, finish]);
  useEffect(() => {
    const frame = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(frame);
      finish();
      if (widget.current !== null) turnstile()?.remove(widget.current);
      widget.current = null;
    };
  }, [render, finish]);
  async function verification() {
    const api = turnstile();
    const id = widget.current;
    if (!api || id === null) return null;
    let timer: ReturnType<typeof setTimeout>;
    try {
      return await new Promise<string | null>((resolve) => {
        pending.current = { resolve, reject: () => resolve(null) };
        timer = setTimeout(() => finish(), 90_000);
        try { api.reset(id); api.execute(id); }
        catch { finish(); }
      });
    } finally { clearTimeout(timer!); }
  }
  return { element, failed, render, verification, scriptError: () => setFailed(true) };
}

function fieldId(field: string) { return "intake-" + field; }
function errorId(field: string) { return fieldId(field) + "-error"; }
function aria(field: string, message?: string, help?: string) {
  return { id: fieldId(field), "aria-invalid": !!message, "aria-describedby": [help, message && errorId(field)].filter(Boolean).join(" ") || undefined };
}

function ErrorMessage({ field, message }: { field: string; message?: string }) {
  return message ? <p className={styles.error} role="alert" id={errorId(field)}>{message}</p> : null;
}

function QuestionField({ question, value, message, locale, change, blur }: {
  question: IntakeQuestion; value: IntakeValue | undefined; message?: string; locale: IntakeLocale;
  change: (value: IntakeValue) => void; blur: () => void;
}) {
  const t = intakeText(locale);
  const key = question.id;
  const description = question.help ? fieldId(key) + "-help" : undefined;
  const label = question.label + (question.required ? " *" : "");
  const help = question.help && <p className={styles.help} id={description}>{question.help}</p>;
  if (intakeChoice(question.type)) {
    return <fieldset {...aria(key, message, description)} className={styles.fieldset} data-intake-focus tabIndex={-1}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) blur(); }}>
      <legend className={styles.stepTitle}>{label}</legend>
      {help}
      {question.options?.map((option) => {
        const multiple = question.type === "multi_choice";
        const selection = Array.isArray(value) ? value : [];
        return <label className={styles.choice} key={option}>
          <input type={multiple ? "checkbox" : "radio"} name={key} value={option}
            checked={multiple ? selection.includes(option) : value === option}
            onChange={(event) => change(multiple ? event.target.checked ? [...selection, option] :
              selection.filter((item) => item !== option) : option)} />
          {option}
        </label>;
      })}
      <ErrorMessage field={key} message={message} />
    </fieldset>;
  }
  const text = typeof value === "number" || typeof value === "string" ? value : "";
  const props = { ...aria(key, message, description), required: question.required, value: text, "data-intake-focus": "",
    onBlur: blur, onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => change(event.target.value) };
  return <div className={styles.field}>
    <h1 className={styles.stepTitle}><label htmlFor={fieldId(key)}>{label}</label></h1>
    {help}
    {question.type === "long_text" ? <textarea {...props} rows={4} maxLength={INTAKE_LIMITS.long} />
      : question.type === "number" ? <input {...props} type="number" inputMode="decimal" {...intakeNumberLimits(key)} />
      : <input {...props} type="text" maxLength={INTAKE_LIMITS.short} />}
    {question.sensitive && !question.help && <p className={styles.help}>{t("sensitiveHelp")}</p>}
    <ErrorMessage field={key} message={message} />
  </div>;
}

type Contact = { name: string; email: string; phone: string; consent: boolean };
type Draft = { contact: Contact; answers: Record<string, IntakeValue>; selectedPackage: string };
type IntakeHistory = { intakePreviousStep?: number; intakeReviewEdit?: boolean };
const contactFields = [
  ["name", "text", "name", 100], ["email", "email", "email", 254], ["phone", "tel", "tel", 64],
] as const;
const intakeField = "input:not([type=hidden]), textarea, select";

function isIntakeValue(value: unknown): value is IntakeValue {
  return typeof value === "string" || (typeof value === "number" && Number.isFinite(value)) ||
    (Array.isArray(value) && value.every((item) => typeof item === "string"));
}

function restoreDraft(key: string, questions: IntakeQuestion[], packages: IntakePackage[], initial: Draft): Draft {
  try {
    const saved = JSON.parse(sessionStorage.getItem(key) ?? "null");
    if (!saved) return initial;
    const contact = Object.fromEntries(contactFields.map(([field, , , max]) =>
      [field, typeof saved.contact?.[field] === "string" ? saved.contact[field].slice(0, max) : ""]));
    const answers = Object.fromEntries(questions.flatMap(({ id }) =>
      isIntakeValue(saved.answers?.[id]) ? [[id, saved.answers[id]]] : []));
    return {
      contact: { name: contact.name, email: contact.email, phone: contact.phone, consent: saved.contact?.consent === true },
      answers,
      selectedPackage: saved.entryPackage === initial.selectedPackage &&
        (saved.selectedPackage === "" || packages.some(({ id }) => id === saved.selectedPackage))
        ? saved.selectedPackage : initial.selectedPackage,
    };
  } catch { return initial; }
}

function stepFromUrl(last: number) {
  const value = new URLSearchParams(location.search).get("step") ?? "0";
  return /^\d+$/.test(value) ? Math.min(Number(value), last) : 0;
}

function writeStep(step: number, state: IntakeHistory | null, replace = false) {
  const url = new URL(location.href);
  if (step) url.searchParams.set("step", String(step));
  else url.searchParams.delete("step");
  if (replace) history.replaceState(state, "", url);
  else history.pushState(state, "", url);
}

function focusField(element: HTMLElement | null | undefined) {
  const target = element?.matches("fieldset")
    ? (element.querySelector<HTMLElement>("input:checked") ?? element.querySelector<HTMLElement>(intakeField)) : element;
  target?.focus({ preventScroll: true });
  target?.scrollIntoView({ block: "nearest", behavior: "instant" });
}

export default function CoachIntakeForm({ form, locale, slug, name: coach, portrait, country, packages, initialPackage, profileLink, siteKey, preview }: {
  form: IntakeForm; locale: IntakeLocale; slug: string; name: string; portrait?: string | null; country?: string;
  packages: IntakePackage[]; initialPackage?: string; profileLink: string; siteKey?: string; preview: boolean;
}) {
  const t = intakeText(locale);
  const contactStep = form.questions.length + 1;
  const reviewStep = contactStep + 1;
  const entryPackage = packages.find(({ id }) => id === initialPackage)?.id ?? "";
  const storageKey = "wings:coach-intake:v1:" + slug;
  const [draft, setDraft] = useState<Draft>(() => ({
    contact: { name: "", email: "", phone: "", consent: false },
    answers: {}, selectedPackage: entryPackage,
  }));
  const currentDraft = useRef(draft);
  const [ready, setReady] = useState(false);
  const [step, setStep] = useState(0);
  const [issues, setIssues] = useState<IntakeIssue[]>([]);
  const [error, setError] = useState<string>();
  const [sending, setSending] = useState(false);
  const [successName, setSuccessName] = useState<string>();
  const { element: captchaElement, failed: captchaFailed, render: renderCaptcha, verification, scriptError } =
    useIntakeCaptcha(preview || successName ? undefined : siteKey);
  const lock = useRef(false);
  const honeypot = useRef<HTMLInputElement>(null);
  const formElement = useRef<HTMLFormElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const requestedFocus = useRef<string | null>(null);
  const autoAdvance = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { contact, answers, selectedPackage } = draft;
  const question = form.questions[step - 1];

  function cancelAutoAdvance() {
    if (autoAdvance.current !== null) clearTimeout(autoAdvance.current);
    autoAdvance.current = null;
  }

  useEffect(() => {
    function restoreStep() {
      cancelAutoAdvance();
      requestedFocus.current = null;
      const requested = stepFromUrl(reviewStep);
      const current = currentDraft.current;
      const firstInvalid = form.questions.findIndex((item) => validateIntakeAnswer(item, current.answers[item.id]).code);
      const invalidContact = validateIntakeContact(current.contact, country).issues.some(({ field }) => field !== "consent");
      const limit = firstInvalid >= 0 ? firstInvalid + 1 : invalidContact ? contactStep : reviewStep;
      const next = Math.min(requested, limit);
      if (next !== requested) writeStep(next, null, true);
      setIssues([]);
      setStep(next);
    }
    const frame = requestAnimationFrame(() => {
      if (!preview) {
        const restored = restoreDraft(storageKey, form.questions, packages, currentDraft.current);
        currentDraft.current = entryPackage ? { ...restored, selectedPackage: entryPackage } : restored;
        setDraft(currentDraft.current);
      }
      restoreStep();
      setReady(true);
    });
    window.addEventListener("popstate", restoreStep);
    return () => {
      cancelAnimationFrame(frame);
      cancelAutoAdvance();
      window.removeEventListener("popstate", restoreStep);
    };
  }, [contactStep, country, entryPackage, form.questions, packages, preview, reviewStep, storageKey]);

  useEffect(() => {
    if (!ready || successName) return;
    const frame = requestAnimationFrame(() => {
      const field = requestedFocus.current;
      requestedFocus.current = null;
      window.scrollTo({ top: 0, behavior: "instant" });
      focusField((field && document.getElementById(fieldId(field))) ||
        stage.current?.querySelector<HTMLElement>("[data-intake-focus]"));
    });
    return () => cancelAnimationFrame(frame);
  }, [ready, step, successName]);

  useEffect(() => {
    const viewport = window.visualViewport;
    const element = formElement.current;
    if (!viewport || !element) return;
    function updateInset() {
      if (!viewport || !element) return;
      const inset = viewport.scale === 1 ? Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop) : 0;
      element.style.setProperty("--intake-keyboard-inset", inset + "px");
    }
    updateInset();
    viewport.addEventListener("resize", updateInset);
    viewport.addEventListener("scroll", updateInset);
    return () => {
      viewport.removeEventListener("resize", updateInset);
      viewport.removeEventListener("scroll", updateInset);
    };
  }, []);

  function updateDraft(patch: Partial<Draft>) {
    const next = { ...currentDraft.current, ...patch };
    currentDraft.current = next;
    setDraft(next);
    if (!preview) {
      try { sessionStorage.setItem(storageKey, JSON.stringify({ ...next, entryPackage })); }
      catch { /* The active form still works when storage is disabled. */ }
    }
  }

  function go(next: number, options?: { edit?: boolean; focus?: string; issue?: string; replace?: boolean }) {
    cancelAutoAdvance();
    requestedFocus.current = options?.issue ?? options?.focus ?? null;
    writeStep(next, options?.replace ? null : { intakePreviousStep: stepFromUrl(reviewStep), intakeReviewEdit: options?.edit }, options?.replace);
    if (!options?.issue) setIssues([]);
    setStep(next);
  }

  function back() {
    cancelAutoAdvance();
    const previous = (history.state as IntakeHistory | null)?.intakePreviousStep;
    if (typeof previous === "number") history.back();
    else go(step - 1, { replace: true });
  }

  function show(fields: IntakeIssue[]) {
    setIssues(fields);
    const field = fields[0]?.field;
    if (!field) return;
    const index = form.questions.findIndex(({ id }) => id === field);
    const target = index >= 0 ? index + 1 : field === "consent" || field === "answers" ? reviewStep : contactStep;
    if (target !== step) go(target, { issue: field });
    else requestAnimationFrame(() => focusField(document.getElementById(fieldId(field))));
  }

  function setFieldIssue(field: string, code?: IntakeIssue["code"]) {
    setIssues((old) => [...old.filter((issue) => issue.field !== field), ...(code ? [{ field, code }] : [])]);
  }

  function message(field: string) {
    const code = issues.find((issue) => issue.field === field)?.code;
    if (!code) return;
    if (field === "name") return t("nameLength");
    if (code === "contact") return t("contactMissing");
    if (field === "email") return t("invalidEmail");
    if (field === "phone") return t("invalidPhone");
    if (code === "length") return t("length", { limit: form.questions.find(({ id }) => id === field)?.type === "short_text" ? INTAKE_LIMITS.short : INTAKE_LIMITS.long });
    if (code === "range") return field === INTAKE_DAYS_ID ? t("daysHelp") : t("range", intakeNumberLimits(field));
    return t(code === "required" ? "fieldRequired" : "invalid");
  }

  function stepIssues(value: Draft): IntakeIssue[] {
    if (question) {
      const { code } = validateIntakeAnswer(question, value.answers[question.id]);
      return code ? [{ field: question.id, code }] : [];
    }
    return step === contactStep ? validateIntakeContact(value.contact, country).issues.filter(({ field }) => field !== "consent") : [];
  }

  function advance() {
    if (!ready || lock.current || step >= reviewStep || stepFromUrl(reviewStep) !== step) return;
    const fields = stepIssues(currentDraft.current);
    if (fields.length) { show(fields); return; }
    const edit = (history.state as IntakeHistory | null)?.intakeReviewEdit;
    go(edit ? reviewStep : step + 1);
  }

  function changeAnswer(item: IntakeQuestion, value: IntakeValue) {
    cancelAutoAdvance();
    updateDraft({ answers: { ...currentDraft.current.answers, [item.id]: value } });
    setFieldIssue(item.id);
    if (item.type === "single_choice" && !validateIntakeAnswer(item, value).code) {
      autoAdvance.current = setTimeout(advance, 300);
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step < reviewStep) { advance(); return; }
    if (!ready || preview || lock.current) return;
    setError(undefined);
    const details = validateIntakeContact(contact, country);
    const responses = validateIntakeAnswers(form, answers);
    const fields = [...responses.issues, ...details.issues];
    if (fields.length) { show(fields); return; }
    lock.current = true;
    setSending(true);
    setIssues([]);
    try {
      const token = await verification();
      if (!token) { setError("captcha_failed"); return; }
      const reply = await fetch("/api/submit-coach-application", { method: "POST", cache: "no-store",
        headers: { "Content-Type": "application/json" }, signal: AbortSignal.timeout(20_000),
        body: JSON.stringify({ ...contact, slug, package_id: selectedPackage || null, answers, captcha: token,
          website: honeypot.current?.value ?? "" }) });
      const result = await reply.json();
      if (reply.ok && result.ok === true) {
        try { sessionStorage.removeItem(storageKey); } catch { /* Storage is optional. */ }
        writeStep(0, null, true);
        setSuccessName(details.name.split(" ")[0]);
      } else if (result.error === "validation_error" && Array.isArray(result.fields) && result.fields.length) {
        show(result.fields);
      } else {
        setError(result.error === "form_unavailable" && [404, 410].includes(reply.status) ? "unavailable" :
          result.error === "rate_limited" || result.error === "captcha_failed" ? result.error : "network");
      }
    } catch { setError("network"); }
    finally { lock.current = false; setSending(false); }
  }

  if (successName) return <section className={styles.panel} role="status">
    <h2>{t("success", { firstName: successName })}</h2>
    <p>{t("successBody", { coach })}</p>
    <Link className={styles.back} href={profileLink}>{t("back")}</Link>
  </section>;

  const contactValues = contactFields.map(([field]) => ({ field, label: t(field), value: contact[field], target: contactStep }));
  const packageName = packages.find(({ id }) => id === selectedPackage)?.name ?? t("noPackage");
  const reviewItems = [
    ...form.questions.map((item, index) => {
      const { value } = validateIntakeAnswer(item, answers[item.id]);
      return { field: item.id, label: item.label, value: Array.isArray(value) ? value.join(", ") : value, target: index + 1 };
    }),
    ...contactValues,
    ...(packages.length ? [{ field: "package_id", label: t("package"), value: packageName, target: contactStep }] : []),
  ];

  return <form ref={formElement} className={styles.form} noValidate onSubmit={(event) => void submit(event)}
    onKeyDown={(event) => {
      if (event.key !== "Enter" || event.nativeEvent.isComposing || event.repeat || !(event.target instanceof HTMLElement)) return;
      if (event.target.closest("button, a, select")) return;
      if (event.target instanceof HTMLTextAreaElement && !event.ctrlKey && !event.metaKey) return;
      event.preventDefault();
      if (step === reviewStep) formElement.current?.requestSubmit();
      else advance();
    }}>
    {!preview && <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive"
      onReady={renderCaptcha} onError={scriptError} />}
    {selectedPackage && <p className={styles.packageSummary}>
      {t("package")} <strong>{packageName}</strong>
    </p>}
    <div className={styles.progress}>
      <div role="status" aria-live="polite" aria-atomic="true">{t("stepProgress", { current: step + 1, total: reviewStep + 1 })}</div>
      <progress aria-hidden="true" value={step + 1} max={reviewStep + 1} />
    </div>

    <div key={step} ref={stage} className={styles.stage}>
      <fieldset className={styles.fields} disabled={sending}>
        {step === 0 && <section className={styles.introPanel}>
          <div className={styles.header}>
            {portrait && <Image src={portrait} width={64} height={64} alt="" className={styles.avatar} unoptimized />}
            <div>
              {!!coach && <p className={styles.coach}>{coach}</p>}
              <h1 className={styles.title} tabIndex={-1} data-intake-focus>{t("title")}</h1>
            </div>
          </div>
          {form.intro_text && <p className={styles.intro}>{form.intro_text}</p>}
        </section>}

        {question && <div className={styles.panel}>
          <QuestionField question={question} value={answers[question.id]} locale={locale} message={message(question.id)}
            change={(value) => changeAnswer(question, value)}
            blur={() => setFieldIssue(question.id, validateIntakeAnswer(question, currentDraft.current.answers[question.id]).code)} />
        </div>}

        {step === contactStep && <section className={styles.panel} aria-labelledby="intake-contact-heading">
          <h1 className={styles.stepTitle} id="intake-contact-heading">{t("contact")}</h1>
          <p id="intake-contact-rule" className={styles.help}>{t("contactRule")}</p>
          {contactFields.map(([key, type, autoComplete, maxLength]) => <div className={styles.field} key={key}>
            <label htmlFor={fieldId(key)}>{t(key)}{key !== "phone" ? " *" : ""}</label>
            <input {...aria(key, message(key), key === "email" && !message(key) ? "intake-email-help" : undefined)}
              data-intake-focus={key === "name" ? "" : undefined} type={type} autoComplete={autoComplete} maxLength={maxLength}
              required={key !== "phone"} value={contact[key]}
              onBlur={() => setFieldIssue(key, validateIntakeContact(currentDraft.current.contact, country).issues.find(({ field }) => field === key)?.code)}
              onChange={(event) => {
                updateDraft({ contact: { ...currentDraft.current.contact, [key]: event.target.value } });
                setFieldIssue(key);
              }} />
            {key === "email" && !message(key) && <p id="intake-email-help" className={styles.help}>{t("contactMissing")}</p>}
            <ErrorMessage field={key} message={message(key)} />
          </div>)}
          {!!packages.length && <div className={styles.field}>
            <label htmlFor={fieldId("package_id")}>{t("package")}</label>
            <select {...aria("package_id", message("package_id"))} value={selectedPackage} onChange={(event) => {
              updateDraft({ selectedPackage: event.target.value });
              setFieldIssue("package_id");
            }}>
              <option value="">{t("noPackage")}</option>
              {packages.map(({ id, name }) => <option value={id} key={id}>{name}</option>)}
            </select>
            <ErrorMessage field="package_id" message={message("package_id")} />
          </div>}
        </section>}

        {step === reviewStep && <section className={styles.panel} aria-labelledby="intake-answers">
          <h1 className={styles.stepTitle} id={fieldId("answers")} tabIndex={-1} data-intake-focus>{t("review")}</h1>
          <ErrorMessage field="answers" message={message("answers")} />
          <dl className={styles.review}>
            {reviewItems.map(({ field, label, value, target }) => <div className={styles.reviewRow} key={field}>
              <dt>{label}</dt>
              <dd>{value === undefined || value === "" ? "—" : value}</dd>
              <button type="button" className={styles.edit} aria-label={t("editField", { field: label })}
                onClick={() => go(target, { edit: true, focus: field })}>{t("edit")}</button>
            </div>)}
          </dl>
          <label className={styles.choice}>
            <input type="checkbox" required {...aria("consent", message("consent"))} checked={contact.consent}
              onBlur={() => setFieldIssue("consent", currentDraft.current.contact.consent ? undefined : "required")}
              onChange={(event) => {
                updateDraft({ contact: { ...currentDraft.current.contact, consent: event.target.checked } });
                setFieldIssue("consent");
              }} />
            {t("consent")}
          </label>
          <Link className={styles.back} href={"/privacy-policy?lang=" + locale + "#coach-application-intake"}
            target="_blank" rel="noopener noreferrer">{t("privacy")}</Link>
          <ErrorMessage field="consent" message={message("consent")} />
        </section>}
      </fieldset>
    </div>

    {!preview && <>
      <div className={styles.trap} aria-hidden="true"><input ref={honeypot} name="website" tabIndex={-1} autoComplete="off" /></div>
      <div ref={captchaElement} />
    </>}
    <div className={styles.footer}>
      {(error || captchaFailed) && <p role="alert" className={styles.error}>{t(error ?? "captcha_failed")}</p>}
      <div className={styles.actions}>
        {step > 0 && <button className={styles.previous} type="button" disabled={sending || !ready} onClick={back}>{t("previousStep")}</button>}
        {step === reviewStep
          ? <button className={styles.submit} type="submit" disabled={!ready || preview || sending || captchaFailed || !contact.consent}>
            {t(sending ? "sending" : "send")}
          </button>
          : <button className={styles.submit} type="button" disabled={!ready || sending || !!stepIssues(draft).length} onClick={advance}>
            {t(step === 0 ? "startForm" : "nextStep")}
          </button>}
      </div>
    </div>
  </form>;
}
