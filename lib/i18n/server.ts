import "server-only";
import { cache } from "react";
import { headers } from "next/headers";
import { siteLanguage, type SiteLanguage } from "../site-language";
import { getCoachSite } from "../coach-website-server";
import {
  type Dictionary,
  languagePath,
  localeRoutes,
  translateText,
} from "./routing";

export const requestPath = cache(
  async () => (await headers()).get("x-wings-path") ?? "/",
);
export const requestLanguage = cache(async () => {
  const [path, requestHeaders] = await Promise.all([requestPath(), headers()]);
  const slug = /^\/coach\/([a-z0-9-]+)(?:\/apply)?$/.exec(path)?.[1]
    ?? /^\/coaching\/apply\/([a-z0-9-]+)$/.exec(path)?.[1];
  if (slug && slug !== "preview") {
    const site = await getCoachSite(slug).catch(() => null);
    if (site && "payload" in site) return siteLanguage(site.payload.locale);
  }
  return siteLanguage(requestHeaders.get("x-wings-locale"));
});
export const getDictionary = cache(
  async (locale: SiteLanguage, path: string): Promise<Dictionary> => {
    if (locale === "en") return {};
    const ui = (await import(`../../messages/${locale}/ui.json`)).default;
    const legal =
      path === "/privacy-policy"
        ? "privacy"
        : path === "/terms-of-service"
          ? "terms"
          : path === "/cookie-policy"
            ? "cookies"
            : null;
    return legal
      ? {
          ...ui,
          ...(await import(`../../messages/${locale}/${legal}.json`)).default,
        }
      : ui;
  },
);

export async function localizeSchema(value: unknown): Promise<unknown> {
  if (
    !localeRoutes.includes(
      (await requestPath()) as (typeof localeRoutes)[number],
    )
  )
    return value;
  const locale = await requestLanguage();
  const dictionary = await getDictionary(locale, await requestPath());
  function walk(item: unknown, key = ""): unknown {
    if (typeof item === "string") {
      if (key === "inLanguage") return locale;
      if (item.startsWith("https://www.wingsapp.fit/")) {
        if (key === "@id" && /\/#(organization|app|website)$/.test(item))
          return item;
        const url = new URL(item);
        return (
          url.origin +
          languagePath(url.pathname + url.search + url.hash, locale)
        );
      }
      return [
        "name",
        "title",
        "description",
        "text",
        "featureList",
        "contactType",
      ].includes(key)
        ? translateText(item, dictionary)
        : item;
    }
    if (Array.isArray(item)) return item.map((part) => walk(part, key));
    if (item && typeof item === "object")
      return Object.fromEntries(
        Object.entries(item).map(([k, v]) => [k, walk(v, k)]),
      );
    return item;
  }
  return walk(value);
}
