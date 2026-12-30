import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CoachWebsite from "@/components/coach/CoachWebsite";
import { roleCopy } from "@/components/pegasus/roleTour";
import { coachingTour } from "@/components/pegasus/coachingTour";
import type { CoachPageData } from "@/lib/coach-website";
import { siteLanguage } from "@/lib/site-language";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return { title: "Alex Marin · " + coachingTour[siteLanguage(locale)].example + " | Wings" };
}

export default async function CoachExample({ params }: Props) {
  const { locale } = await params;
  const lang = siteLanguage(locale);
  if (lang !== locale) notFound();
  const t = roleCopy[lang];
  const { site, example } = coachingTour[lang];
  const profile: CoachPageData = {
    locale: lang,
    branding: { name: "Alex Marin", slug: "alex-marin", headline: site[0], color: "#fce2b3" },
    presentation: {
      layout: "full_bleed", font: "sporty", corner: "soft", promise: site[1],
      background: { kind: "library", photo: "pexels-6389886", overlay: "dark", strength: 42, blur: 0, grain: false },
    },
    about: { summary: t.intro, approach: t.approach },
    packages: [
      { name: t.offers[0], services: ["workout_plans", "nutrition_plans", "weekly_checkins"] },
      { name: t.offers[1], services: ["in_person_training", "technique_feedback", "progress_monitoring"] },
    ],
    coaching: {
      modes: ["online", "in_person"], city: "București", country: "RO",
      languages: ["ro", "en"], clients: ["beginners", "experienced"], services: [], availability: "open",
    },
    experience: {}, specializations: [], specializationLabels: {}, testimonials: [], transformations: [],
    primaryContact: "", contact: {},
  };
  return <CoachWebsite profile={profile} preview example={{
    label: example, back: t.returnLink, returnHref: `/${lang}#trainer-website`,
    applyHref: `/${lang}#trainer-requests`,
  }} />;
}
