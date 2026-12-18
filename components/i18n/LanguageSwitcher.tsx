"use client";

import { Globe } from "lucide-react";
import { useLocale } from "./LocaleProvider";
import {
  isLocale,
  languagePath,
  LANGUAGE_COOKIE,
  LANGUAGE_MAX_AGE,
} from "@/lib/i18n/routing";
import { siteLanguages } from "@/lib/site-language";

const names = {
  en: "English",
  ro: "Română",
  it: "Italiano",
  de: "Deutsch",
  fr: "Français",
  es: "Español",
};
const labels = {
  en: "Website language",
  ro: "Limba site-ului",
  it: "Lingua del sito",
  de: "Sprache der Website",
  fr: "Langue du site",
  es: "Idioma del sitio",
};
export default function LanguageSwitcher() {
  const { locale } = useLocale();
  return (
    <label className="wings-language-switcher" title={labels[locale]}>
      <Globe size={16} aria-hidden="true" />
      <span className="sr-only">{labels[locale]}</span>
      <select
        value={locale}
        aria-label={labels[locale]}
        onChange={(event) => {
          const selected = event.target.value;
          if (!isLocale(selected)) return;
          try {
            document.cookie = `${LANGUAGE_COOKIE}=${selected}; Path=/; Max-Age=${LANGUAGE_MAX_AGE}; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
          } catch {
            /* The explicit URL still preserves the choice. */
          }
          const url = new URL(window.location.href);
          const next = languagePath(
            url.pathname + url.search + url.hash,
            selected,
          );
          if (next === url.pathname + url.search + url.hash) {
            url.searchParams.set("lang", selected);
            window.location.assign(url.pathname + url.search + url.hash);
          } else window.location.assign(next);
        }}
      >
        {siteLanguages.map((code) => (
          <option key={code} value={code}>
            {names[code]}
          </option>
        ))}
      </select>
    </label>
  );
}
