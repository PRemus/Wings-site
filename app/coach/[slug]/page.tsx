import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import CoachWebsite from "@/components/coach/CoachWebsite";
import StructuredData from "@/components/seo/StructuredData";
import { coachContactHref, coachSlug } from "@/lib/coach-website";
import { coachWebsiteSeo } from "@/lib/coach-website-seo";
import { coachIntakeSiteKey, getCoachIntakeSite } from "@/lib/coach-intake-server";
import { NOINDEX } from "@/lib/seo";
import { webApplicationOptions } from "@/lib/coaching-request-server";
import { coachMarketingParams } from "@/lib/coach-analytics";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<Record<string,string | string[] | undefined>> };
const ogLocales = { en: "en_US", ro: "ro_RO", it: "it_IT", de: "de_DE", fr: "fr_FR", es: "es_ES" };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const site = await getCoachIntakeSite((await params).slug);
  if (!site || "redirect" in site) return { title: "Coach website | Wings", robots: NOINDEX, openGraph: null, twitter: null };
  const { name, title, description, url, image, icon } = coachWebsiteSeo(site);
  return {
    title: { absolute: title }, description, alternates: { canonical: url }, icons: { icon },
    robots: site.indexable ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } } : NOINDEX,
    openGraph: { type: "website", locale: ogLocales[site.payload.locale] ?? "en_US", title, description, siteName: name, url,
      images: [{ url: image, width: 1200, height: 630, alt: name }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function Page({ params,searchParams }: Props) {
  const site = await getCoachIntakeSite((await params).slug);
  if (!site) notFound();
  if ("redirect" in site) {
    if (!coachSlug.test(site.redirect)) notFound();
    const tracking = coachMarketingParams(await searchParams);
    permanentRedirect("/coach/" + site.redirect + (tracking.size ? "?" + tracking : ""));
  }
  const { name, description, url, portrait } = coachWebsiteSeo(site);
  const intakeEnabled = !!site.form?.enabled && !!coachIntakeSiteKey();
  const [application,query] = await Promise.all([intakeEnabled ? null : webApplicationOptions(site.slug),searchParams]);
  const sameAs = (["instagram", "tiktok", "youtube", "facebook", "website"] as const)
    .map((kind) => coachContactHref(kind, site.payload.contact[kind])).filter(Boolean);
  return <>
    <StructuredData data={{
      "@context": "https://schema.org", "@type": "ProfilePage", url, inLanguage: site.payload.locale,
      dateModified: site.publishedAt, mainEntity: {
        "@type": "Person", name, url, description, jobTitle: site.payload.branding.headline,
        ...(portrait ? { image: portrait } : {}), ...(sameAs.length ? { sameAs } : {}),
      },
    }} />
    <CoachWebsite profile={site.payload} intakeEnabled={intakeEnabled} application={application} publication={site.publishedAt}
      source={query.from === "marketplace" ? "web_marketplace" : "coach_website"} />
  </>;
}
