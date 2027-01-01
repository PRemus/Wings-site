import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import CoachIntakePage from "@/components/coach/CoachIntakePage";
import { coachIntakeSiteKey, getCoachIntakeSite } from "@/lib/coach-intake-server";
import { coachWebsiteSeo } from "@/lib/coach-website-seo";
import { coachSlug } from "@/lib/coach-website";
import { NOINDEX } from "@/lib/seo";

export const dynamic = "force-dynamic";
type Props = PageProps<"/coach/[slug]/apply">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const site = await getCoachIntakeSite((await params).slug);
  if (!site || "redirect" in site || !site.form?.enabled) return { robots: NOINDEX, openGraph: null, twitter: null };
  const { title, description, name, url, image } = coachWebsiteSeo(site);
  return { title: { absolute: title }, description, robots: NOINDEX, referrer: "no-referrer",
    openGraph: { type: "website", title, description, url, siteName: name, images: [{ url: image, alt: name }] } };
}

export default async function ApplyPage({ params, searchParams }: Props) {
  const site = await getCoachIntakeSite((await params).slug);
  if (!site) notFound();
  const { package: requested } = await searchParams;
  const packageId = typeof requested === "string" && /^[a-f0-9-]{36}$/.test(requested) ? requested : undefined;
  if ("redirect" in site) {
    if (!coachSlug.test(site.redirect)) notFound();
    permanentRedirect("/coach/" + site.redirect + "/apply" + (packageId ? "?package=" + packageId : ""));
  }
  return <CoachIntakePage profile={site.payload} form={site.form} intakeRevision={site.intakeRevision}
    packageId={packageId} siteKey={coachIntakeSiteKey()} />;
}
