import Link from "next/link";
import AnalyticsPreferencesButton from "./AnalyticsPreferencesButton";
import { metaPrivacyCopy } from "@/lib/meta-privacy-copy";
import { siteLanguages } from "@/lib/site-language";
import { requestLanguage } from "@/lib/i18n/server";
import { languagePath } from "@/lib/i18n/routing";

export default async function MetaPrivacyNotice() {
  const locale = await requestLanguage();
  const introduction = {
    en: "This website-specific notice supplements the policy above. Read it in your preferred language:",
    ro: "Această informare pentru site completează politica de mai sus. Alege limba în care vrei să o citești:",
    it: "Questa informativa sul sito integra la politica precedente. Scegli la lingua:",
    de: "Dieser Hinweis zur Website ergänzt die obige Richtlinie. Wähle deine Sprache:",
    fr: "Cette notice propre au site complète la politique ci-dessus. Choisissez votre langue :",
    es: "Este aviso del sitio complementa la política anterior. Elige tu idioma:",
  };
  return (
    <section
      id="meta-pixel-notice"
      data-no-translate="true"
      className="my-10 space-y-5 border-t border-white/10 pt-8 text-sm leading-7 text-slate-400"
      aria-labelledby="meta-privacy-title"
    >
      <h2 id="meta-privacy-title" className="text-xl font-bold text-white">
        {metaPrivacyCopy[locale].title}
      </h2>
      <p>{introduction[locale]}</p>
      <div className="space-y-3">
        {siteLanguages.map((language) => (
          <details
            key={language}
            id={`meta-pixel-${language}`}
            lang={language}
            className="scroll-mt-24 rounded-md border border-white/10 p-4"
            open={language === locale}
          >
            <summary className="cursor-pointer font-semibold text-teal-300">
              {metaPrivacyCopy[language].name}
            </summary>
            <h3 className="my-3 font-semibold text-slate-200">
              {metaPrivacyCopy[language].title}
            </h3>
            {metaPrivacyCopy[language].paragraphs.map((text, index) => (
              <p key={index} className="mt-3">
                {text}
              </p>
            ))}
            <p className="mt-3 flex flex-wrap gap-x-4">
              <a
                href="https://www.facebook.com/privacy/policy/"
                className="text-cyan-400 underline"
              >
                Meta Privacy Policy
              </a>
              <a
                href="https://www.facebook.com/policies/cookies/"
                className="text-cyan-400 underline"
              >
                Meta Cookie Policy
              </a>
              <Link
                href={languagePath("/cookie-policy", locale)}
                className="text-cyan-400 underline"
              >
                Wings Cookie Policy
              </Link>
              <a
                href="mailto:wings.app@yahoo.com"
                className="text-cyan-400 underline"
              >
                wings.app@yahoo.com
              </a>
            </p>
          </details>
        ))}
      </div>
      <AnalyticsPreferencesButton />
    </section>
  );
}
