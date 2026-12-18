"use client";

import { useRef, useState,useSyncExternalStore,type FormEvent } from "react";
import { leadCopy, leadCurrency, leadError, leadExperience, leadGoals, leadModes,
  leadPeriods, leadServices, type LeadLabel } from "@/lib/coaching-request-copy";
import { guestApplication } from "@/lib/coaching-request-client";
import { coachTrackingAllowed,trackCoach,visitorForCoachApplication } from "@/lib/coach-analytics-client";
import { coachLabels } from "@/lib/coach-website-copy";
import type { CoachLocale } from "@/lib/coach-website";
import type { ApplicationChoices,ApplicationOptions } from "@/lib/coaching-request-server";
import styles from "./coaching-application.module.css";

const noSubscription=()=>()=>undefined;
const clientReady=()=>true;
const serverPending=()=>false;

export default function ApplicationForm({ options, choices, locale, initialPackage, source }: {
  options: ApplicationOptions; choices:ApplicationChoices; locale: CoachLocale; initialPackage?: string; source:string;
}) {
  const t = leadCopy(locale);
  const web = coachLabels(locale);
  const ready=useSyncExternalStore(noSubscription,clientReady,serverPending);
  const operation = useRef("");
  const recoveryEmail = useRef("");
  const inFlight = useRef(false);
  const [pending,setPending] = useState(false);
  const [sent,setSent] = useState(false);
  const [error,setError] = useState<LeadLabel>();
  const started = useRef(false);
  const start = () => {
    if (started.current || !coachTrackingAllowed()) return;
    started.current=true;
    trackCoach({ slug:options.slug,event:"form_start",surface:source === "web_marketplace" ? "web_marketplace" : "web" });
  };
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    const form = new FormData(event.currentTarget);
    const text = (key:string) => String(form.get(key) ?? "").trim();
    const fields:Record<string,unknown> = { firstName:text("firstName"),lastName:text("lastName"),email:text("email"),
      language:text("language"),goals:form.getAll("goals").map(String) };
    for (const key of ["phone","country","city","experience","mode","coaching","objective","lookingFor","start","message"]) {
      if (text(key)) fields[key] = key === "phone" ? text(key).replace(/[ ()-]/g,"") : text(key);
    }
    const budget = text("budget").replace(",",".");
    if (budget) {
      if (!/^\d{1,8}(\.\d{1,2})?$/.test(budget)) { setError("invalid"); return; }
      fields.budgetMinor = Math.round(Number(budget) * 100);
      fields.currency = text("currency");
      fields.period = text("period");
    }
    inFlight.current = true;
    setPending(true); setError(undefined);
    try {
      operation.current ||= crypto.randomUUID();
      start();
      const analyticsVisitor=await visitorForCoachApplication().catch(() => undefined);
      await guestApplication("submit",{ slug:options.slug,fields,package:text("package"),source,
        consent:form.get("consent") === "on",website:text("website"),operation:operation.current,
        analyticsVisitor });
      recoveryEmail.current = String(fields.email);
      setSent(true);
    } catch (failure) { setError(leadError(failure)); }
    finally { inFlight.current = false; setPending(false); }
  }
  const choice = (name:LeadLabel, ids:readonly LeadLabel[]) => <label>{t(name)}<select name={name}>
    <option value="">{t("any")}</option>{ids.map((id) => <option key={id} value={id}>{t(id)}</option>)}
  </select></label>;
  if (sent) return <section role="status" className={styles.panel}>
    <h2>{t("checkEmail")}</h2>
    {error && <p role="alert">{t(error)}</p>}
    <button type="button" className={styles.secondary} disabled={pending} onClick={() => {
      setPending(true); setError(undefined);
      void guestApplication("recover",{ slug:options.slug,email:recoveryEmail.current }).catch((failure) => setError(leadError(failure)))
        .finally(() => setPending(false));
    }}>{t("recover")}</button>
  </section>;
  return <form className={styles.form} method="post" action="/api/coaching-applications" onChange={start} onSubmit={submit} aria-busy={pending || !ready}>
    <div className={styles.panel}>
      {!!options.packages.length && <label>{t("package")}<select name="package" defaultValue={options.packages.some((item) => item.key === initialPackage) ? initialPackage : ""}>
        <option value="">{t("noPackage")}</option>{choices.packages.map(({id,name},index) => <option key={id + index} value={id}>{name}</option>)}
      </select></label>}
      <div className={styles.grid}>
        <label>{t("firstName")}<input name="firstName" autoComplete="given-name" maxLength={70} required /></label>
        <label>{t("lastName")}<input name="lastName" autoComplete="family-name" maxLength={70} required /></label>
        <label>{t("email")}<input type="email" autoComplete="email" name="email" maxLength={254} required /></label>
        <label>{t("language")}<select name="language" defaultValue={locale}>{choices.languages.map(({id,name}) => <option value={id} key={id}>{name}</option>)}</select></label>
      </div>
      <fieldset className={styles.choices}><legend>{t("goals")}</legend>
        {leadGoals.map((goal) => <label key={goal}><input type="checkbox" name="goals" value={goal} /><span>{t(goal)}</span></label>)}
      </fieldset>
      <p className={styles.muted}>{t("formNote")}</p>
    </div>
    <details className={styles.panel}><summary>{t("optional")}</summary>
      <div className={styles.grid}>
        <label>{t("phone")}<input name="phone" type="tel" autoComplete="tel" maxLength={25} /></label>
        <label>{t("country")}<select name="country" autoComplete="country"><option value="">{t("any")}</option>
          {choices.countries.map(({id,name}) => <option key={id} value={id}>{name}</option>)}</select></label>
        <label>{t("city")}<input name="city" autoComplete="address-level2" maxLength={100} /></label>
        {choice("experience",leadExperience)}{choice("mode",leadModes)}{choice("coaching",leadServices)}
        <label>{t("budget")}<input name="budget" inputMode="decimal" maxLength={11} /></label>
        <label>{t("currency")}<select name="currency">{leadCurrency.map((id) => <option key={id}>{id}</option>)}</select></label>
        <label>{t("period")}<select name="period" defaultValue="month">{leadPeriods.map((id) => <option value={id} key={id}>{web(id)}</option>)}</select></label>
        <label>{t("start")}<input name="start" type="date" /></label>
      </div>
      {(["objective","lookingFor","message"] as const).map((key) => <label key={key}>{t(key)}<textarea name={key} rows={2} maxLength={600} /></label>)}
    </details>
    <div className={styles.honeypot} aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
    <div className={styles.panel}>
      <label className={styles.consent}><input name="consent" type="checkbox" required /><span>{t("consent")}{" "}
        <a href="/privacy-policy#coaching-applications" target="_blank" rel="noopener noreferrer">{t("privacy")}</a></span></label>
      {error && <p role="alert" className={styles.error}>{t(error)}</p>}
      <button disabled={pending || !ready} className={styles.primary} type="submit">{t("send")}</button>
      {options.responseTime && <p className={styles.muted}>{t("responseTime")} · {options.responseTime}</p>}
    </div>
  </form>;
}

