import type { PlanKey } from "./plans.ts";
import { aiAllowances } from "./ai-marketing.ts";

type FeatureKey =
  | "planning"
  | "templates"
  | "progress"
  | "communication"
  | "supplements"
  | "pegas"
  | "athleteMode"
  | "aiWorkouts"
  | "aiNutrition"
  | "aiClient"
  | "aiMeals";
export type PricingFeature = {
  key: FeatureKey;
  label: string;
  included: boolean;
};

export function pricingFeatures(plan: PlanKey | "free"): PricingFeature[] {
  const features: PricingFeature[] = [
    { key: "planning", label: "Workout & nutrition plans", included: true },
    { key: "templates", label: "Reusable templates", included: true },
    { key: "progress", label: "Progress & check-ins", included: true },
    { key: "communication", label: "Chat & coaching packages", included: true },
    { key: "supplements", label: "Supplements", included: true },
    { key: "pegas", label: "Pegas · AI guide for trainers", included: true },
  ];
  if (plan !== "free") {
    features.push({ key: "athleteMode", label: "Athlete Mode (iOS and Android)", included: true });
  }
  return [
    ...features,
    {
      key: "aiWorkouts",
      label: `AI workout imports / month · ${aiAllowances.planImportsMonthly[plan]}`,
      included: true,
    },
    {
      key: "aiNutrition",
      label: `AI nutrition plan imports / month · ${aiAllowances.planImportsMonthly[plan]}`,
      included: true,
    },
    {
      key: "aiClient",
      label: plan === "free"
        ? "1 AI meal photo analysis per client, once"
        : `AI meal analyses per client / month · ${plan === "pro" ? 10 : 5}`,
      included: true,
    },
    {
      key: "aiMeals",
      label:
        plan === "free"
          ? "1 trainer meal photo / month"
          : `${aiAllowances.mealCreationsMonthly[plan]} AI meal creations / month`,
      included: true,
    },
  ];
}
