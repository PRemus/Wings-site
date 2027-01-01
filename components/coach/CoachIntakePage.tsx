import Link from "next/link";
import { coachAccent, mediaHref, type CoachPageData } from "@/lib/coach-website";
import { coachWebsiteThemeVariables } from "@/lib/coach-website-theme";
import { visibleIntakeOptions } from "@/lib/coach-intake-server";
import { intakeLocale, type IntakeForm } from "@/lib/coach-intake-schema";
import { intakeText } from "@/lib/coach-intake-copy";
import CoachIntakeForm from "./CoachIntakeForm";
import website from "./coach.module.css";
import styles from "./intake.module.css";

export default function CoachIntakePage({ profile, form, intakeRevision, packageId, siteKey, preview = false, language }: {
  intakeRevision?: number;
  profile: CoachPageData; form?: IntakeForm; packageId?: string; siteKey?: string; preview?: boolean; language?: string;
}) {
  const locale = intakeLocale(language ?? profile.locale);
  const t = intakeText(locale);
  const name = profile.branding.name.trim();
  const portrait = mediaHref(profile.branding.photo || profile.branding.logo, preview);
  const back = preview ? "/coach/preview" : "/coach/" + profile.branding.slug;
  const theme = coachWebsiteThemeVariables(profile.design, coachAccent(profile.branding.color), profile.presentation);
  return <div className={website.site} lang={locale} style={theme}>
    {preview && <aside className={website.preview}>{t("previewNote")}</aside>}
    <main className={styles.main}>
      {form && (preview || (form.enabled && siteKey)) ?
        <CoachIntakeForm key={intakeRevision} form={form} intakeRevision={intakeRevision} name={name} portrait={portrait} locale={locale} slug={profile.branding.slug}
          country={profile.coaching?.country} packages={visibleIntakeOptions(profile)} initialPackage={packageId}
          profileLink={back} siteKey={siteKey} preview={preview} /> : <section className={styles.panel}>
        <p>{t("unavailable")}</p>
        <Link className={styles.back} href={back}>{t("back")}</Link>
      </section>}
    </main>
  </div>;
}
