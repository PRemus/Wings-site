export const siteLanguages = ["en", "ro", "it", "de", "fr", "es"] as const;
export type SiteLanguage = (typeof siteLanguages)[number];

export function siteLanguage(value?: string | null): SiteLanguage {
  const code = value?.toLowerCase().split(/[-_]/)[0];
  return siteLanguages.includes(code as SiteLanguage)
    ? (code as SiteLanguage)
    : "en";
}

export function pageLanguage(): SiteLanguage {
  if (typeof document === "undefined") return "en";
  return siteLanguage(
    document
      .querySelector("main[lang], [data-page-language], .marketing-site[lang]")
      ?.getAttribute("lang") || document.documentElement.lang,
  );
}
