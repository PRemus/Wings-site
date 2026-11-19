# Wings Website 2.0

Local implementation, November 19, 2026. No commit, push, production deployment,
backend deployment, database change, store configuration or purchase was performed.

## Audit and approach

The existing homepage is `app/page.tsx`, assembled from server-rendered marketing
sections and small client components. It already has the Wings navy palette,
Geist typography, genuine optimized app screenshots, responsive device frames,
mobile navigation, keyboard-operated template tabs, a payment screenshot gallery,
scroll reveals, consent-gated analytics and centralized SEO/discovery data.

These are reused. Account, confirmation, recovery, deletion, Stripe Connect and
billing URLs remain in place. No new dependency or thin SEO landing page is added.

The [HubFit reference](https://hubfit.com/) was reviewed for benefit-led narrative,
grouped capabilities, product-led explanations and recurring conversion points.
No HubFit copy, statistics, customer stories, assets or design are reproduced.

The main opportunities were the lack of AI content, download-only hero conversion,
non-playable coming-soon demo cards, AI usage missing from plan descriptions, and
the lack of a distinct client-experience narrative.

## Implemented presentation

- Hero: Wings branding, AI positioning and trainer audience; trial and product
  explorer links; official App Store/Google Play links remain visible.
- `#ai`: a large workout-import showcase plus differentiated food-tracking and
  trainer meal-creation presentations. Imports require review; nutrition values
  are explicitly estimates. No generated app screens or invented AI results.
- Existing dashboards, workouts, nutrition modes, templates, progress, chat,
  packages, payments and multilingual showcases remain. Calendar/scheduling and
  the iPhone-connected Apple Watch companion are explained in the client band.
- `#demo`: six keyboard-accessible workflow tabs with actual Wings captures and
  simple workflow diagrams. No misleading play buttons, broken players, or
  visible coming-soon notices. Native MP4/WebM players activate only when real
  sources are configured.
- Pricing: same EUR 10 / 5 clients and EUR 20 / 30 clients, same original-price
  strikeouts, early-bird wording, trial rules and purchase route. AI allowances
  are separate; the client app is free, not the trainer's coaching packages.
- Testimonials: reusable component returns nothing until real, publication-
  approved feedback is added to `lib/testimonials.ts`. No fake social proof.
- SEO: homepage metadata, SoftwareApplication features, visible FAQ/FAQPage and
  both AI discovery documents now include AI capabilities and estimate caveats.
  Existing public allowlist, sitemap, canonicals and utility noindex remain.
- Responsive fixed-size media frames, keyboard focus, mobile menu, reduced motion,
  responsive screenshots and the single high-priority hero capture are retained.

## Verified AI configuration and release boundary

### Free tier correction

The owner's follow-up adds **Wings Free: EUR 0, up to 2 active clients, no AI**.
It is now the first card on the homepage and `/pricing`, with feature icons and
explicit unavailable markers for AI. Its link opens the app-download section,
not Stripe. `freeTrainerPlan` in `lib/plans.ts` is separate from the paid
`trainerPlans` array and the `starter | pro` checkout type. No backend entitlement,
subscription purchase or plan-change implementation is modified. FAQ, discovery
text, pricing metadata and structured offers reflect the same free tier.

Additional files: `components/marketing/PricingFeatures.tsx` and
`lib/pricing-presentation.ts` share the feature labels and availability. Regression
tests confirm all three cards, Free exclusion from checkout, AI exclusions, and
the existing paid billing scenarios. The suite now has 28 unit tests.

### Paid AI allowances

Presentation constants live in `lib/ai-marketing.ts`. They do not grant credits,
read private balances or affect billing. Values were read from the local app
repository, not guessed from plan names:

| Information                                                      | Source in `C:/Users/Home/CoachSync`                                                                        |
| ---------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| 10 workout imports per UTC calendar month, same on Starter/Pro   | `supabase/migrations/20261107110900_workout_import_lifetime_credits.sql`, `docs/workout-import-credits.md` |
| Production rollout of that allowance                             | `docs/audits/workout-import-credits-production-2026-11-07.md`                                              |
| Separate trainer meal creation: 5 Starter / 15 Pro per UTC month | `supabase/migrations/20261108120249_ai_meal_photo_text_import.sql`, `docs/ai-meal-import.md`               |
| Workout packs of 10, 30, 100                                     | `supabase/functions/_shared/workout-credit-products.ts`                                                    |
| No purchased-workout expiry; no free monthly carryover           | `docs/workout-import-credits.md`                                                                           |

The pack catalog does not prove regional store availability or successful live
purchases. The website directs visitors to the app for actual availability,
balances and prices. No pack price is advertised. The meal allowance is for
**trainer meal creation**, not an invented client food-photo quota. AI usage is
not described as unlimited.

**Review before publishing:** the owner brief confirms client AI meal-photo
tracking as a new feature. This is presented as requested, but the inspected
local mobile source and `docs/ai-meal-import.md` explicitly verify the trainer
photo/text editor, not the client AI diary flow. Some mobile release notes also
still require a native build. Confirm the shipped client feature/build before
approving these public claims. No client capability, current live quota setting
or store purchase was inferred from a production backend mutation or AI call.

## Adding the real videos

The only media configuration is `lib/product-media.ts`. `FeatureMedia` is shared
by the AI section and explorer, so replacing a preview updates both locations.
All `sources` arrays are intentionally empty today. Original old demo posters
remain available; none are presented as AI recordings.

Put recordings in these suggested locations (do not create empty files):

| Configuration key | MP4                                    | Optional WebM                           |
| ----------------- | -------------------------------------- | --------------------------------------- |
| `workoutImport`   | `public/videos/ai-workout-import.mp4`  | `public/videos/ai-workout-import.webm`  |
| `foodTracking`    | `public/videos/ai-food-tracking.mp4`   | `public/videos/ai-food-tracking.webm`   |
| `mealCreation`    | `public/videos/ai-meal-creation.mp4`   | `public/videos/ai-meal-creation.webm`   |
| `nutrition`       | `public/videos/nutrition-planning.mp4` | `public/videos/nutrition-planning.webm` |
| `progress`        | `public/videos/client-progress.mp4`    | `public/videos/client-progress.webm`    |
| `business`        | `public/videos/coaching-business.mp4`  | `public/videos/coaching-business.webm`  |

Then update the relevant entry, for example:

```ts
sources: [
  { src: "/videos/ai-workout-import.webm", type: "video/webm" },
  { src: "/videos/ai-workout-import.mp4", type: "video/mp4" },
],
poster: "/product/demo-workout.webp", // optional; defaults to the real screenshot
captions: "/videos/ai-workout-import.en.vtt", // optional WebVTT; supply for spoken audio
```

HTTPS video URLs work too. These use browser controls, inline mobile playback,
`preload="none"`, stable presentation heights, and an actual screenshot poster.
No autoplay. Supply captions for spoken content and recordings that do not expose
private client details. A real AI screenshot can also replace the screen used
by a preview through the existing screenshot registry.

Remaining assets: real feature recordings/captions, optional approved AI-specific
screenshots, and permissioned customer feedback. None blocks the current preview.

## Changed files

- `app/page.tsx`: composition and homepage stylesheet import.
- `app/homepage-v2.css`: new presentation and responsive/motion rules.
- `app/marketing.css`: removes obsolete demo styles.
- `components/Hero.tsx`, `Navbar.tsx`, `Footer.tsx`, `FinalCTA.tsx`: messaging/links.
- `components/Features.tsx`, `HowItWorks.tsx`: small presentation/copy refinements.
- `components/DemoSection.tsx`: accessible workflow explorer.
- `components/PricingSection.tsx`, `PricingPageContent.tsx`: AI presentation;
  existing session, current-plan, upgrade and checkout behavior unchanged.
- `components/marketing/AIShowcase.tsx`, `ClientExperience.tsx`, `FeatureMedia.tsx`,
  `Testimonials.tsx`: new reusable marketing components.
- `components/marketing/LanguageShowcase.tsx`, `PaymentShowcase.tsx`: labels.
- `lib/marketing.ts`: screenshots retained; obsolete demo registry removed.
- `lib/product-media.ts`, `ai-marketing.ts`, `testimonials.ts`: new content config.
- `lib/seo.ts`, `structured-data.ts`, `faqs.ts`, `llms.ts`: synchronized AI content.
- `tests/marketing.test.ts`, `scripts/verify-marketing.mjs`: content/UI regressions.
- `docs/marketing-redesign.md`, `docs/website-2.0.md`: handoff and current media docs.

## Validation and preview

Run from `C:/Users/Home/wings-app`:

```powershell
npm run dev -- --hostname 127.0.0.1 --port 3000
npm run lint
npm run typecheck
npm test
npm run build
```

Preview: http://127.0.0.1:3000/ (also works at http://localhost:3000/).

The browser scripts use a separately supplied Playwright installation and Edge,
not an added runtime dependency. Set `NODE_PATH` to that installation and run:

```powershell
$env:PREVIEW_URL='http://127.0.0.1:3000'
node scripts/verify-marketing.mjs
# For the existing full SEO check, start the production build on port 3001:
$env:PREVIEW_URL='http://127.0.0.1:3001'
node scripts/verify-seo.mjs
```

Browser output/screenshots are written to `%TEMP%/wings-website-2`, not the repo.
The marketing check covers 320, 390, 768, 1440 and 1920px layouts, overflow,
headings, duplicate IDs, image loads, in-page links, all explorer tabs, template
tabs, mobile Escape/focus behavior and logged-out checkout. It also intercepts
all Supabase calls in isolated fake-session tests for new, Starter trial, Starter
paid and Pro users; no real authentication, Stripe checkout or purchase is made.
These verify UI/request contracts, not live payment processing.

The SEO check covers 8 public and 8 utility pages, metadata/canonical/social tags,
schemas, sitemap, robots, discovery text, noindex headers, legacy redirects, 404
and mobile/desktop rendering. Existing routes and backend modules are unchanged.
Local unthrottled timings are not field Core Web Vitals or physical-device tests.

Results: lint, TypeScript, all 27 unit tests and the production build passed.
Both browser suites passed with no JavaScript errors, broken screenshots or
horizontal page overflow at the tested sizes. The 4 mocked billing states passed.
Production-build desktop/mobile lab checks recorded CLS 0; these are not a field
performance guarantee. Actual store purchases, authenticated live billing and
physical iOS/Android playback cannot be validated without the missing recordings
and authorized device/account tests.

No production publication is authorized by this implementation task.
