import { intakeLocale } from "@/lib/coach-intake-schema";
import { intakeText } from "@/lib/coach-intake-copy";

export default function CoachIntakePrivacyNotice({ language }: { language: unknown }) {
  const locale = intakeLocale(language);
  const t = intakeText(locale);
  return <section id="coach-application-intake" lang={locale} className="mb-10 space-y-4 text-sm leading-7 text-slate-400">
    <h2 className="text-xl font-bold text-white">{t("privacyTitle")}</h2>
    <p>{t("privacyUse")}</p>
    <p>{t("botProtection")}{" "}
      <a className="underline" href="https://developers.cloudflare.com/turnstile/reference/turnstile-privacy-addendum/">
        {t("turnstilePrivacy")}
      </a>
    </p>
  </section>;
}
