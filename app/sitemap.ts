import type { MetadataRoute } from "next";
import { canonicalUrl, publicPages } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPages.map(({ path }) => ({ url: canonicalUrl(path) }));
}
