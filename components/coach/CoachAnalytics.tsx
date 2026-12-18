"use client";

import { useEffect,useRef,useSyncExternalStore } from "react";
import { OPEN_PREFERENCES } from "@/lib/analytics-config";
import { coachAnalyticsEnabled } from "@/lib/coach-analytics";
import { coachTrackingAllowed,trackCoach } from "@/lib/coach-analytics-client";
import { subscribeToConsent } from "@/lib/cookie-consent";
import { cookieCopy } from "@/lib/cookie-copy";
import type { CoachLocale } from "@/lib/coach-website";

const serverOff = () => false;
const shares: Record<CoachLocale,string> = { en:"Share profile",ro:"Distribuie profilul",it:"Condividi profilo",de:"Profil teilen",fr:"Partager le profil",es:"Compartir perfil" };

export function CoachPrivacyButton({ locale,className }: { locale:CoachLocale; className?:string }) {
  return coachAnalyticsEnabled && <button className={className} type="button" onClick={() => window.dispatchEvent(new Event(OPEN_PREFERENCES))}>{cookieCopy[locale].settings}</button>;
}

export function CoachShareButton({ locale,slug,className }: { locale:CoachLocale; slug:string; className?:string }) {
  const copied = useRef<HTMLSpanElement>(null);
  const share = async () => {
    const url = new URL("/coach/" + slug,location.origin).href;
    try {
      if (navigator.share) await navigator.share({ url });
      else if (navigator.clipboard) {
        await navigator.clipboard.writeText(url);
        if (copied.current) copied.current.textContent = { en:"Link copied",ro:"Link copiat",it:"Link copiato",de:"Link kopiert",fr:"Lien copié",es:"Enlace copiado" }[locale];
      }
    } catch { /* The visitor can dismiss the share sheet. */ }
  };
  return <><button type="button" className={className} data-coach-share onClick={() => void share()}>{shares[locale]}</button><span className="sr-only" aria-live="polite" ref={copied} /></>;
}

export default function CoachAnalytics({ slug,publication,marketplace = false }: { slug?:string; publication?:string; marketplace?:boolean }) {
  const allowed = useSyncExternalStore(subscribeToConsent,coachTrackingAllowed,serverOff);
  const viewed = useRef(false);
  useEffect(() => {
    if (!allowed) {
      viewed.current=false;
      return;
    }
    const surface = marketplace ? "web_marketplace" : "web";
    const root = document.querySelector(marketplace && !slug ? "[data-coach-directory]" : "[data-coach-website]");
    if (!root) return;
    let activeSeconds = 0;
    const view = () => {
      if (slug && !viewed.current && document.visibilityState === "visible") {
        viewed.current=true;
        trackCoach({ slug,surface,event:"website_view" });
      }
    };
    const visibilityTimers = new Map<Element,ReturnType<typeof setTimeout>>();
    const visible = new Set<Element>();
    const schedule = (target:Element) => {
      if (document.visibilityState !== "visible" || visibilityTimers.has(target)) return;
      visibilityTimers.set(target,setTimeout(() => {
        visibilityTimers.delete(target);
        if (!visible.has(target) || document.visibilityState !== "visible") return;
        observer?.unobserve(target);
        visible.delete(target);
        const element = target as HTMLElement;
        if (element.dataset.coachCard) trackCoach({ slug:element.dataset.coachCard,surface,event:"marketplace_impression" });
        if (slug && element.dataset.coachPackage !== undefined) trackCoach({ slug,surface,event:"package_view",publication,position:Number(element.dataset.coachPackage) });
        if (slug && element.dataset.coachSection) trackCoach({ slug,surface,event:"section_view",detail:element.dataset.coachSection });
      },1000));
    };
    const observer = typeof IntersectionObserver === "undefined" ? undefined : new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
          visible.add(entry.target); schedule(entry.target);
        } else {
          visible.delete(entry.target);
          clearTimeout(visibilityTimers.get(entry.target)); visibilityTimers.delete(entry.target);
        }
      }
    },{ threshold:0.5 });
    const onVisibility = () => {
      view();
      if (document.visibilityState === "visible") {
        for (const target of visible) schedule(target);
      } else {
        for (const timeout of visibilityTimers.values()) clearTimeout(timeout);
        visibilityTimers.clear();
      }
    };
    view();
    root.querySelectorAll("[data-coach-card],[data-coach-package],[data-coach-section]").forEach((el) => observer?.observe(el));
    document.addEventListener("visibilitychange",onVisibility);
    const click = (event: Event) => {
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>("a,button") : null;
      if (!target || document.visibilityState !== "visible") return;
      const card = target.closest<HTMLElement>("[data-coach-card]")?.dataset.coachCard;
      if (card && target instanceof HTMLAnchorElement) trackCoach({ slug:card,surface,event:"marketplace_open" });
      if (!slug) return;
      const position = target.closest<HTMLElement>("[data-coach-package]")?.dataset.coachPackage;
      if (position !== undefined && target instanceof HTMLAnchorElement) trackCoach({ slug,surface,publication,event:"package_click",position:Number(position) });
      if ("coachApply" in target.dataset) trackCoach({ slug,surface,event:"apply_click" });
      if (target.dataset.coachContact) trackCoach({ slug,surface,event:"contact_click",detail:target.dataset.coachContact });
      if ("coachShare" in target.dataset) trackCoach({ slug,surface,event:"share_click" });
    };
    root.addEventListener("click",click,true);
    const interval = slug ? setInterval(() => {
      if (document.visibilityState === "visible" && document.hasFocus()) activeSeconds += 5;
    },5000) : undefined;
    let sentEngagement = false;
    const finalize = () => {
      if (slug && !sentEngagement && activeSeconds) {
        sentEngagement = true;
        trackCoach({ slug,surface,event:"engaged",seconds:Math.min(activeSeconds,60) });
      }
    };
    window.addEventListener("pagehide",finalize,true);
    return () => {
      finalize();
      window.removeEventListener("pagehide",finalize,true);
      root.removeEventListener("click",click,true);
      document.removeEventListener("visibilitychange",onVisibility);
      observer?.disconnect();
      clearInterval(interval);
      for (const timeout of visibilityTimers.values()) clearTimeout(timeout);
    };
  },[allowed,slug,publication,marketplace]);
  return null;
}
