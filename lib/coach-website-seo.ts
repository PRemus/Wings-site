import { coachLabels } from "./coach-website-copy";
import { mediaHref, type CoachSite } from "./coach-website";
import { canonicalUrl } from "./seo";

export function coachWebsiteSeo(site: CoachSite) {
  const { branding, about, locale } = site.payload;
  const name = branding.name.trim();
  const title = name + " | " + (branding.headline.trim() || coachLabels(locale)("coach")) + " | Wings";
  const summary = (site.payload.presentation?.promise?.trim() || about.summary?.trim() || branding.headline.trim()).replace(/\s+/g, " ");
  const description = summary.length > 160 ? summary.slice(0, 157).trimEnd() + "…" : summary;
  const url = canonicalUrl("/coach/" + site.slug);
  const asset = mediaHref(branding.photo) ?? mediaHref(branding.logo);
  const version = encodeURIComponent(site.publishedAt);
  return { name, title, description, url,
    image: canonicalUrl(`/coach/${site.slug}/social-image?v=${version}`),
    icon: canonicalUrl(`/coach/${site.slug}/profile-icon?v=${version}`),
    portrait: asset ? canonicalUrl(asset) : null,
  };
}
