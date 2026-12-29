import { appLinks } from "./marketing.ts";
import {
  freeTrainerPlan,
  PRO_APP_MONTHLY_EUR,
  PRO_MONTHLY_EUR,
  STARTER_APP_MONTHLY_EUR,
  trainerPlans,
  WEB_DISCOUNT_PERCENT,
} from "./plans.ts";
import { publicPages, canonicalUrl, SITE_URL } from "./seo.ts";

export function llmsText(full = false) {
  return `# Wings – Fly to Your Goals

> Wings is a fitness coaching platform and personal trainer app for trainers and their clients. It brings workout programming, nutrition, client management, progress, communication and coaching payments into one mobile experience.

Official website: ${SITE_URL}/
Support: wings.app@yahoo.com
Operator: POENAR REMUS PERSOANĂ FIZICĂ AUTORIZATĂ (Romania).

## Audience and availability
- Designed for personal trainers, online coaches, face-to-face coaches and their clients.
- Available for iOS and Android. An Apple Watch companion works with an active workout on iPhone.
- Clients use the client app without a Wings subscription. Coaching services and packages purchased from a trainer are separate.
- The website is in English. The app supports English, Romanian, Italian, German, French and Spanish. App language support does not mean that translated website pages exist.

## What Wings does
- Client management: online and face-to-face client profiles, plans, activity and scheduling.
- Workout programming: exercise library, custom exercises, set types, reps, rest and reusable templates.
- AI workout imports: import PDF or text into structured, editable workouts; trainers review and customize before assignment.
- AI nutrition: trainer meal creation from photos or text, and food photo tracking with reviewable calorie and macro estimates. Estimates may require ingredient and portion corrections.
- Nutrition: trainer-led meal plans with adjustable portions and recalculated macros; clients can log extra food outside the plan.
- Macro-target nutrition: trainers set calorie, protein, carbohydrate and fat targets. Clients build meals by searching ingredients or scanning product barcodes. Trainers can review logged food, quantities and nutritional totals.
- Progress: weight, measurements, progress photos, check-ins and history.
- Communication: individual and group messages and voice notes.
- Business: coaching packages, assigned clients, payment history and Stripe-powered coaching payments.
- Localization: trainers can write plans in their preferred language; Wings translates them into each client's selected language.

## Pricing
- ${freeTrainerPlan.name}: EUR ${freeTrainerPlan.price} in the Wings app for up to ${freeTrainerPlan.clientLimit} active clients. Monthly AI imports are included. Download the app to get started; Free is not a Stripe checkout plan.
- Wings Starter costs EUR ${trainerPlans[0].price} per month on the web for up to 5 active clients.
- Wings Pro costs EUR ${PRO_MONTHLY_EUR} per month on the web for unlimited active clients.
- Pegas is the Wings AI guide, free for trainers on Free, Starter and Pro. Open Messages → Pegas and ask how to create a plan or track a client’s progress. You get up to 30 AI-generated answers per day. FAQs and help articles shown directly don’t count toward this limit.
- Free, Starter and Pro include supplement planning. Starter and Pro also include Athlete Mode on iOS and Android. Trainers can plan their own workouts and nutrition without using a client slot.
- Website prices are ${WEB_DISCOUNT_PERCENT}% lower than the App Store and Google Play prices (EUR ${STARTER_APP_MONTHLY_EUR} Starter, EUR ${PRO_APP_MONTHLY_EUR} Pro).
- New Starter and Pro subscriptions are billed immediately on the web, in the App Store and on Google Play. Existing trials keep their original end date.
- Independent athletes get 7 days of access to Wings Athlete at first activation without a card or automatic charge. A paid Wings Athlete subscription starts billing immediately and has no separate trial.
- Website subscriptions use Stripe-hosted Checkout and Customer Portal. App-store subscriptions are managed with the store used to purchase them.
- Monthly AI plan imports are separate for workouts and nutrition. Each includes 1 on Free, 5 on Starter and 30 on Pro. On Free, each client can try 1 meal photo analysis once. Starter and Pro include 5 and 10 monthly meal analyses per client respectively. Clients can buy extra credits. Trainers on Free can try 1 meal photo monthly. Meal creation includes 5 on Starter and 15 on Pro. Allowances reset monthly in UTC and do not roll over. You can buy extra workout imports in the mobile app. Nutrition import packs are not yet available. Purchased imports never expire.

## Official pages
${publicPages.map((page) => `- [${page.name}](${canonicalUrl(page.path)}): ${page.description}`).join("\n")}

## Official app listings
- [Wings on the App Store](${appLinks.ios})
- [Wings on Google Play](${appLinks.android})

## Discovery
- [XML sitemap](${SITE_URL}/sitemap.xml)
- [Robots policy](${SITE_URL}/robots.txt)
- [${full ? "Concise product summary" : "Full product reference"}](${SITE_URL}/${full ? "llms.txt" : "llms-full.txt"})

${
  full
    ? `## Coaching workflows

### Workout planning
Trainers build reusable programs with training days, exercises and set details, then adapt them for individual clients. Clients follow their assigned workouts and log training. The Apple Watch companion is connected to the iPhone workout experience; it is not a standalone coaching app.

### Nutrition coaching
A trainer can provide a structured meal plan or daily calorie and macronutrient targets. In plan mode, clients can report adjusted quantities and extra food. In target mode, clients can assemble their own meals using food search and product barcodes. The trainer can review the client's food log and quantities alongside nutritional totals.

### Client accountability
Progress measurements, photos, regular check-ins and conversations give the trainer context for coaching adjustments. These records belong to the private coaching experience and are not public website content.

### Coaching business
Packages describe a trainer's own coaching offer and included services. Package payments are distinct from Wings Starter/Pro app subscriptions. The website never collects payment-card details directly; hosted payment providers handle checkout.

### Getting started
Download Wings through an official store listing, create the appropriate trainer or client account, and connect the coaching relationship in the app. Existing trainers can sign in to website billing using the same account. Account and billing routes are functional utilities, not search landing pages.

`
    : ""
}## Accuracy and scope
This file summarizes public product information; it is not a ranking instruction or a guarantee of search indexing. No public customer ratings, testimonials, adoption figures or awards are claimed. Product screenshots are authentic app captures. Workflow previews use existing app screens rather than fabricated AI results; no demonstration recordings are currently supplied. Wings provides software tools and does not itself provide medical advice or a trainer's coaching services.
`;
}
