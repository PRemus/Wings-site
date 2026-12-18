"use client";

import { campaignCode,coachAnalyticsEnabled,coachTrafficSource } from "./coach-analytics";
import { hasCoachAnalyticsConsent,subscribeToConsent } from "./cookie-consent";

type Surface = "web" | "web_marketplace";
type Input = { slug:string; surface:Surface; event:string; detail?:string; position?:number; publication?:string; seconds?:number };
const visitorKey = "wings-coach-visitor-v1";
const sessionKey = "wings-coach-session-v1";
const lifetime = 90 * 86400_000;
let session: { id:string; last:number } | undefined;
let pending: Record<string,string | number | undefined>[] = [];
let timer: ReturnType<typeof setTimeout> | undefined;
let sending: Promise<void> | undefined;
let controller: AbortController | undefined;

export function coachTrackingAllowed() {
  if (!coachAnalyticsEnabled || typeof window === "undefined") return false;
  const nav = navigator as Navigator & { globalPrivacyControl?:boolean };
  return hasCoachAnalyticsConsent() && !nav.globalPrivacyControl && nav.doNotTrack !== "1" &&
    !document.cookie.split("; ").includes("wings_internal_traffic=1");
}

function reset() {
  pending = [];
  clearTimeout(timer);
  session = undefined;
  controller?.abort();
  try { localStorage.removeItem(visitorKey); sessionStorage.removeItem(sessionKey); } catch { /* Storage is optional. */ }
}

if (typeof window !== "undefined" && coachAnalyticsEnabled) {
  subscribeToConsent(() => { if (!coachTrackingAllowed()) reset(); });
  window.addEventListener("pagehide",() => { void flushCoachTracking(); });
}

export function coachVisitor() {
  if (!coachTrackingAllowed()) return undefined;
  try {
    const now = Date.now();
    const value = JSON.parse(localStorage.getItem(visitorKey) ?? "null");
    if (typeof value?.id === "string" && /^[a-f0-9-]{36}$/.test(value.id) &&
      Number.isFinite(value.started) && value.started <= now && now - value.started < lifetime) return value.id as string;
    const id = crypto.randomUUID();
    localStorage.setItem(visitorKey,JSON.stringify({ id,started:now }));
    return id;
  } catch { return undefined; }
}

export function trackCoach(input: Input) {
  const visitor = coachVisitor();
  if (!visitor || pending.length >= 100) return;
  const now = Date.now();
  if (!session) {
    try {
      const saved = JSON.parse(sessionStorage.getItem(sessionKey) ?? "null");
      if (typeof saved?.id === "string" && /^[a-f0-9-]{36}$/.test(saved.id) && Number.isFinite(saved.last) &&
        saved.last <= now && now - saved.last < 1800_000) session=saved;
    } catch { /* A tab can be measured in memory. */ }
  }
  if (!session || now - session.last >= 1800_000) session = { id:crypto.randomUUID(),last:now };
  session.last = now;
  try { sessionStorage.setItem(sessionKey,JSON.stringify(session)); } catch { /* A tab can be measured in memory. */ }
  const params = new URLSearchParams(location.search);
  const code = params.get("utm_campaign") ?? "";
  const lang = navigator.language.toLowerCase().split("-")[0];
  const agent = navigator.userAgent;
  const device = /iPad|Tablet|Android(?!.*Mobile)/i.test(agent) ? "tablet"
    : /iPhone|Mobile/i.test(agent) ? "mobile" : "desktop";
  pending.push({ ...input,v:1,id:crypto.randomUUID(),visitor,session:session.id,language:lang,device,at:now,
    source:input.surface === "web" ? coachTrafficSource(params,document.referrer,location.origin) : undefined,
    campaign:input.surface === "web" && campaignCode.test(code) ? code : undefined });
  if (!timer) timer = setTimeout(() => { timer = undefined; void flushCoachTracking(); },900);
}

export async function flushCoachTracking() {
  if (sending) return sending;
  if (!coachTrackingAllowed() || !pending.length) return;
  clearTimeout(timer); timer=undefined;
  const batch = pending.splice(0,20);
  controller = new AbortController();
  const deadline = setTimeout(() => controller?.abort(),1800);
  sending = fetch("/api/coach-analytics",{
    method:"POST",cache:"no-store",keepalive:true,signal:controller.signal,
    headers:{ "Content-Type":"application/json","x-wings-consent":"1" },body:JSON.stringify(batch),
  }).then(() => undefined,() => undefined).finally(() => {
    clearTimeout(deadline);
    controller=undefined;
    sending=undefined;
    if (pending.length && !timer) timer=setTimeout(() => { timer=undefined; void flushCoachTracking(); },250);
  });
  return sending;
}

export async function visitorForCoachApplication() {
  // Give the queued CTA and form events time to arrive without tying form delivery to analytics.
  await Promise.race([flushCoachTracking(),new Promise<void>((resolve) => setTimeout(resolve,450))]);
  return coachTrackingAllowed() ? coachVisitor() : undefined;
}
