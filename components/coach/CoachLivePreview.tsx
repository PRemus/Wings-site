"use client";

import { useEffect, useState } from "react";
import type { CoachPageData } from "@/lib/coach-website";
import CoachWebsite from "./CoachWebsite";
import styles from "./coach.module.css";

type Frame = { profile: CoachPageData; images: Record<string, string>; device: "mobile" | "desktop" };

export default function CoachLivePreview() {
  const [frame, setFrame] = useState<Frame>();
  useEffect(() => {
    const update = (event: Event) => {
      const payload = (event as CustomEvent<Frame>).detail;
      if (!payload?.profile?.branding || (payload.device !== "mobile" && payload.device !== "desktop")) return;
      const viewport = document.querySelector<HTMLMetaElement>('meta[name="viewport"]');
      viewport?.setAttribute("content", payload.device === "desktop" ? "width=1280" : "width=device-width, initial-scale=1");
      document.documentElement.lang = payload.profile.locale;
      setFrame(payload);
    };
    window.addEventListener("wings-coach-preview", update);
    (window as Window & { ReactNativeWebView?: { postMessage: (message: string) => void } })
      .ReactNativeWebView?.postMessage("wings-coach-preview-ready");
    return () => window.removeEventListener("wings-coach-preview", update);
  }, []);

  if (!frame) return null;
  return <div className={styles.liveFrame} onClick={(event) => {
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest("a");
    if (link && !link.getAttribute("href")?.startsWith("#")) event.preventDefault();
  }}>
    <CoachWebsite profile={frame.profile} preview previewImages={frame.images} />
  </div>;
}
