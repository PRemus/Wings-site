"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { coachLabels } from "@/lib/coach-website-copy";
import { coachLocales, previewToken } from "@/lib/coach-website";
import { readCoachWebsiteDesign } from "@/lib/coach-website-theme";
import styles from "@/components/coach/coach.module.css";

export default function OpenCoachPreview() {
  const params = useSearchParams();
  const language = params.get("lang");
  const intake = params.get("view") === "apply";
  const t = coachLabels(coachLocales.find((locale) => locale === language) ?? "en");
  const themeIds = params.getAll("theme_id");
  const themeModes = params.getAll("theme_mode");
  const themeId = themeIds.length === 1 ? themeIds[0] : undefined;
  const themeMode = themeModes.length === 1 ? themeModes[0] : undefined;
  const started = useRef(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    async function open() {
      const grant = window.location.hash.slice(1);
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
      try {
        if (!previewToken.test(grant)) throw new Error();
        const response = await fetch("/coach/preview/session", {
          method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ grant }),
          credentials: "same-origin", cache: "no-store",
        });
        if (!response.ok) throw new Error();
        const design = readCoachWebsiteDesign(themeId, themeMode);
        const next = new URLSearchParams(design);
        if (intake && language) next.set("lang", language);
        window.location.replace((intake ? "/coach/preview/apply" : "/coach/preview") + (next.size ? "?" + next : ""));
      } catch {
        setFailed(true);
      }
    }
    void open();
  }, [intake, language, themeId, themeMode]);
  return <div className={styles.site}>
    <main className={styles.notice} aria-live="polite">
      <h1 className={styles.sectionTitle}>{t(failed ? "previewUnavailable" : "previewOpening")}</h1>
      {failed && <p>{t("previewReopen")}</p>}
    </main>
  </div>;
}
