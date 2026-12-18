import "server-only";
import { cache } from "react";
import { getCoachSite } from "./coach-website-server";
import { readIntakeForm } from "./coach-intake-schema";
import type { CoachPageData } from "./coach-website";

export function coachIntakeSiteKey() {
  const key = process.env.COACH_INTAKE_TURNSTILE_SITE_KEY?.trim();
  const bridge = process.env.COACH_INTAKE_BRIDGE_SECRET;
  return key && bridge && bridge.length >= 32 ? key : undefined;
}

export function visibleIntakeOptions(profile: CoachPageData) {
  return profile.packages.flatMap(({ id, name }) => id ? [{ id, name }] : []);
}

export const getCoachIntakeSite = cache(async (slug: string) => {
  const site = await getCoachSite(slug);
  if (!site || "redirect" in site) return site;
  return { ...site, form: readIntakeForm(site.payload.intake_form) };
});
