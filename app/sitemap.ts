import type { MetadataRoute } from "next";
import { canonicalUrl, publicPages } from "@/lib/seo";
import { listCoachSitemap } from "@/lib/coach-website-server";
import { marketplaceAvailable } from "@/lib/coach-marketplace-server";
import { siteLanguages } from "@/lib/site-language";
import { languagePath } from "@/lib/i18n/routing";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = publicPages.flatMap(({ path }) => siteLanguages.map(locale => ({
    url: canonicalUrl(languagePath(path, locale)),
    alternates: { languages: Object.fromEntries([...siteLanguages.map(lang => [lang, canonicalUrl(languagePath(path, lang))]), ["x-default", canonicalUrl(languagePath(path, "en"))]]) },
  })));
  if (await marketplaceAvailable().catch(() => false)) entries.push({ url: canonicalUrl("/coaches") });
  try {
    const coaches = await listCoachSitemap(50000 - entries.length);
    return entries.concat(coaches.map(({ slug, lastModified }) => ({ url: canonicalUrl("/coach/" + slug), lastModified })));
  } catch {
    console.warn("Coach entries could not be loaded for the sitemap");
    return entries;
  }
}
