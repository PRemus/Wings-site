import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    // OAI-SearchBot, GPTBot, ClaudeBot/Claude-SearchBot and PerplexityBot inherit
    // this rule. Utility HTML remains crawlable so its noindex can be read.
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
