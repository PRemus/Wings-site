// Website checkouts are paid through Stripe, whose fees are far lower than
// App Store / Google Play commission, so the web price is 10% lower.
export const WEB_DISCOUNT_PERCENT = 10;
export const STARTER_APP_MONTHLY_EUR = 10;
export const PRO_APP_MONTHLY_EUR = 50;
export const webPrice = (appPrice: number) =>
  Math.round(appPrice * (100 - WEB_DISCOUNT_PERCENT)) / 100;
/** Monthly Pro price charged on the website (Stripe). */
export const PRO_MONTHLY_EUR = webPrice(PRO_APP_MONTHLY_EUR);

export type PlanKey = "starter" | "pro";

// The free app tier is informational, not a Stripe checkout plan.
export const freeTrainerPlan = {
  key: "free",
  name: "Wings Free",
  price: 0,
  clientLimit: 2,
  limit: "Up to 2 active clients",
  description:
    "Start coaching in the Wings app with up to 2 active clients, completely free. Monthly AI imports are included.",
} as const;

export type TrainerPlan = {
  key: PlanKey;
  name: string;
  /** Monthly website (Stripe) price, after the web discount. */
  price: number;
  /** Monthly App Store / Google Play reference price. */
  appPrice: number;
  limit: string;
  description: string;
  features: string[];
  featured: boolean;
};

export const trainerPlans: TrainerPlan[] = [
  {
    key: "starter",
    name: "Wings Starter",
    price: webPrice(STARTER_APP_MONTHLY_EUR),
    appPrice: STARTER_APP_MONTHLY_EUR,
    limit: "Up to 5 active clients",
    description:
      "A focused workspace for independent trainers building their client base.",
    features: [
      "Workout and nutrition planning",
      "Progress tracking and check-ins",
      "Trainer-client messaging",
      "Client photos and measurements",
      "Supplements",
      "Pegas · AI guide for trainers",
      "Athlete Mode (iOS and Android)",
    ],
    featured: false,
  },
  {
    key: "pro",
    name: "Wings Pro",
    price: PRO_MONTHLY_EUR,
    appPrice: PRO_APP_MONTHLY_EUR,
    limit: "Unlimited active clients",
    description:
      "More capacity for established trainers running a growing coaching business.",
    features: [
      "Everything in Starter",
      "Supplements",
      "Pegas · AI guide for trainers",
      "Athlete Mode (iOS and Android)",
      "Organized coaching workflow",
      "Built for higher client volume",
    ],
    featured: true,
  },
];
