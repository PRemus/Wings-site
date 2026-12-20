import { aiAllowances } from "./ai-marketing.ts";

export const faqs = [
  {
    question: "Who is Wings built for?",
    answer:
      "Wings is a fitness coaching platform for personal trainers, online coaches and their clients. Whether your sessions happen in the gym or online, it keeps your coaching workflow together.",
  },
  {
    question: "Do my clients need a subscription?",
    answer:
      "No. Trainer subscriptions are based on your active-client capacity. Your clients can use the Wings client app without buying a Wings subscription. Any coaching packages you offer are separate.",
  },
  {
    question: "Can I use Wings on iPhone and Android?",
    answer:
      "Yes. Wings is available on the App Store and Google Play. An Apple Watch companion works with the iPhone app during active workouts.",
  },
  {
    question: "Can trainers use Wings for free?",
    answer:
      "Yes. Wings Free lets trainers coach up to 2 active clients in the Wings app for EUR 0. Core coaching features are included, but AI features are not. Choose Starter or Pro when you need more active clients and access to AI tools.",
  },
  {
    question: "What's the difference between Starter and Pro?",
    answer:
      "Both plans include workout and nutrition planning, templates, progress tracking and messaging. Starter supports up to 5 active clients. With Pro, you can coach unlimited clients and manage supplements for €45 a month.",
  },
  {
    question: "Can I import my existing workout programs with AI?",
    answer:
      "Yes. Import a PDF or paste a program as text. Wings AI extracts exercises and workout structure into an editable plan. Review and customize the result before assigning it to a client.",
  },
  {
    question: "How does AI food tracking work?",
    answer:
      "Clients can photograph a meal to get AI-assisted food identification and calorie and macro estimates, then review, adjust and save it to their diary. These are estimates, not exact measurements or medical advice; ingredients and portions may need correcting.",
  },
  {
    question: "Can trainers create meals with AI?",
    answer:
      "Yes. Start with a meal photograph or text description, review ingredients and quantities in the meal editor, then save it into your nutrition workflow. You remain in control of the final plan.",
  },
  {
    question: "What AI usage is included? Can I get more?",
    answer: `Eligible trainers receive ${aiAllowances.workoutImportsMonthly} workout imports each UTC calendar month on Starter and Pro. Trainer AI meal creation has a separate monthly allowance: ${aiAllowances.mealCreationsMonthly.starter} on Starter and ${aiAllowances.mealCreationsMonthly.pro} on Pro. Unused monthly workout imports do not roll over. Check the app for additional workout import packs, subject to store availability; purchased workout imports do not expire. See the app for your current balance and applicable purchase prices. These are separate allowances, not unlimited AI usage.`,
  },
  {
    question: "Can I reuse my workout and nutrition plans?",
    answer:
      "Yes. Build reusable workout and meal templates, then personalize exercises, set types, portions and targets for each client.",
  },
  {
    question: "How do subscriptions and payments work?",
    answer:
      "Trainer plans are available through the website and supported app stores. Website checkout is hosted by Stripe. Coaching package payments use Stripe, with trainers connecting their own account. Manage or cancel your subscription through the provider you purchased it from.",
  },
  {
    question: "Can I try Wings before paying?",
    answer:
      "New trainer web subscriptions include a 14-day trial. Trial eligibility on iOS and Android is shown by the app store before purchase. Changing an existing plan does not start a second trial.",
  },
  {
    question: "Which languages does Wings support?",
    answer:
      "Wings supports English, Romanian, Italian, German, French and Spanish. You can choose your language in the app settings.",
  },
] as const;
