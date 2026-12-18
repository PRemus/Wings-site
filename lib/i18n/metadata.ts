import type { Metadata } from "next";
import {
  createPageMetadata,
  canonicalUrl,
  publicPages,
  utilityPages,
} from "@/lib/seo";
import { getDictionary, requestLanguage } from "./server";
import { languagePath, translateText } from "./routing";
import { siteLanguages } from "../site-language";

const ogLocales = {
  en: "en_US",
  ro: "ro_RO",
  it: "it_IT",
  de: "de_DE",
  fr: "fr_FR",
  es: "es_ES",
};
type PagePath = Parameters<typeof createPageMetadata>[0];
export async function localizedPageMetadata(path: PagePath): Promise<Metadata> {
  const locale = await requestLanguage();
  const dictionary = await getDictionary(locale, path);
  const original = createPageMetadata(path);
  const page = [...publicPages, ...utilityPages].find(
    (page) => page.path === path,
  )!;
  const title = translateText(page.title, dictionary);
  const description = translateText(page.description, dictionary);
  const canonical = canonicalUrl(languagePath(path, locale));
  return {
    ...original,
    ...(path === "/delete-account" ? { referrer: "no-referrer" as const } : {}),
    title: { absolute: title },
    description,
    alternates: {
      canonical,
      languages: Object.fromEntries([
        ...siteLanguages.map((language) => [
          language,
          canonicalUrl(languagePath(path, language)),
        ]),
        ["x-default", canonicalUrl(languagePath(path, "en"))],
      ]),
    },
    openGraph: {
      ...original.openGraph,
      title,
      description,
      url: canonical,
      locale: ogLocales[locale],
      alternateLocale: siteLanguages
        .filter((lang) => lang !== locale)
        .map((lang) => ogLocales[lang]),
    },
    twitter: { ...original.twitter, title, description },
  };
}
