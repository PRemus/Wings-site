// Presentation only: these values do not grant entitlements or change billing.
// Sources and verification boundaries are documented in docs/website-2.0.md.
export const aiAllowances = {
  planImportsMonthly: { free: 1, starter: 5, pro: 30 },
  mealCreationsMonthly: { starter: 5, pro: 15 },
  workoutCreditPacks: [10, 30, 100],
} as const;
