import type { PlanKey } from "./plans.ts";
import { aiAllowances } from "./ai-marketing.ts";

type FeatureKey =
  | "planning"
  | "templates"
  | "progress"
  | "communication"
  | "supplements"
  | "aiWorkouts"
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
  ];
  if (plan === "pro") {
    features.push({ key: "supplements", label: "Supplements", included: true });
  }
  return [
    ...features,
    {
      key: "aiWorkouts",
      label:
        plan === "free"
          ? "AI workout imports not included"
          : `${aiAllowances.workoutImportsMonthly} AI workout imports / month`,
      included: plan !== "free",
    },
    {
      key: "aiMeals",
      label:
        plan === "free"
          ? "AI meal creation not included"
          : `${aiAllowances.mealCreationsMonthly[plan]} AI meal creations / month`,
      included: plan !== "free",
    },
  ];
}
