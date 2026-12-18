"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { languagePath } from "@/lib/i18n/routing";
import { siteLanguage } from "@/lib/site-language";
import { leadCopy, leadError, leadStatuses, type LeadLabel } from "@/lib/coaching-request-copy";
import { guestApplication } from "@/lib/coaching-request-client";
import { appLinks } from "@/lib/marketing";
import styles from "./coaching-application.module.css";

type View = { id?:string; name?:string; status?:typeof leadStatuses[number]; createdAt?:string; expiresAt?:string };
type Flow = { type:"verify" | "claim" | "status" | "app"; value:string };
const secret = /^[a-f0-9]{64}$/;
const uuid = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/;
function readFlow(): Flow | null {
  const fragment = new URLSearchParams(location.hash.slice(1));
  for (const type of ["verify","claim","status","app"] as const) {
    const value = fragment.get(type);
    if (value && (type === "app" ? uuid : secret).test(value)) return {type,value};
  }
  return null;
}
export default function CoachingStatus() {
  const [locale,setLocale] = useState("en");
  const [flow,setFlow] = useState<Flow>();
  const [data,setData] = useState<View>();
  const [error,setError] = useState<LeadLabel>();
  const [sent,setSent] = useState(false);
  const [busy,setBusy] = useState(false);
  const [confirmation,setConfirmation] = useState<"withdraw"|"delete">();
  const loaded = useRef(false);
  const t = leadCopy(locale);
  useEffect(() => {
    let active=true;
    queueMicrotask(() => {
      if (!active || loaded.current) return;
      loaded.current = true;
      setLocale(navigator.language.split("-")[0]);
      const next = readFlow();
      if (location.hash) history.replaceState(null,"",location.pathname);
      if (next) setFlow(next);
      if (next?.type === "app" || next?.type === "verify") return;
      const action = next?.type === "claim" ? "inspect_claim" : "status";
      setBusy(true);
      void guestApplication<View>(action,next ? {token:next.value} : {}).then((result) => { if (active) setData(result); })
        .catch((failure) => { if (active) setError(leadError(failure)); }).finally(() => { if (active) setBusy(false); });
    });
    return () => { active=false; };
  },[]);
  const verify = () => {
    if (flow?.type !== "verify") return;
    setBusy(true); setError(undefined);
    void guestApplication<View>("verify",{token:flow.value}).then((result) => {
      setFlow(undefined); setData(result); setSent(true);
    }).catch((failure) => setError(leadError(failure))).finally(() => setBusy(false));
  };
  const apply = (action:"withdraw"|"delete") => {
    setConfirmation(undefined); setBusy(true); setError(undefined);
    void guestApplication<View>(action,{ expected:data?.id,token:flow?.type === "status" ? flow.value : undefined })
      .then((result) => setData(action === "delete" ? undefined : { ...data,...result }))
      .catch((failure) => setError(leadError(failure))).finally(() => setBusy(false));
  };
  const deepLink = flow?.type === "claim" && data?.status ?
    "wings://coaching-confirm?claim=" + flow.value : flow?.type === "app" ? "wings://my-coaching-applications?request=" + flow.value : null;
  return <section className={styles.panel} aria-busy={busy}>
    <h1>{sent ? t("sent") : t("mine")}</h1>
    {error && <p role="alert" className={styles.error}>{t(error)}</p>}
    {sent && <p role="status">{t("nextSteps")}</p>}
    {data?.name && <h2>{data.name}</h2>}
    {data?.status && leadStatuses.includes(data.status) && <p role="status">{t(data.status)}</p>}
    {flow?.type === "verify" && <button type="button" onClick={verify} disabled={busy} className={styles.primary}>{t("verify")}</button>}
    {deepLink && <><a className={styles.primary} href={deepLink}>{data?.status === "accepted" ? t("confirm") : t("openApp")}</a>
      <p><a href={appLinks.ios}>App Store</a> · <a href={appLinks.android}>Google Play</a></p></>}
    {data?.status && flow?.type !== "claim" && <>
      {!["converted","declined","withdrawn","expired"].includes(data.status) &&
        <button className={styles.secondary} onClick={() => setConfirmation("withdraw")} disabled={busy}>{t("withdraw")}</button>}
      <button className={styles.secondary} onClick={() => setConfirmation("delete")} disabled={busy}>{t("removeData")}</button>
      {confirmation && <div role="group" aria-label={t(confirmation === "delete" ? "removeData" : "withdraw")}>
        <button className={styles.primary} disabled={busy} onClick={() => apply(confirmation)}>
          {t(confirmation === "delete" ? "removeData" : "withdraw")}
        </button>
        <button className={styles.secondary} onClick={() => setConfirmation(undefined)} aria-label={t("status")}>×</button>
      </div>}
    </>}
    <Link href={languagePath("/privacy-policy#coaching-applications", siteLanguage(locale))}>{t("privacy")}</Link>
  </section>;
}
