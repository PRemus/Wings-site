# Wings marketing redesign

Local implementation only. Do not deploy until approved by the owner.

## Preview

From `C:\Users\Home\wings-app`, run `npm run dev` and open
`http://localhost:3000`. Use `npm run dev -- --port 3001` if port 3000 is occupied.

## Architecture and scope

The homepage remains `app/page.tsx`, using server-rendered feature sections and
small client components for the mobile menu, template tabs, payment gallery and
scroll reveals.
Marketing styles are in `app/marketing.css`. Shared navigation/footer retain
existing product, billing, support, waitlist and legal URLs. Authentication,
Supabase configuration, billing functions, subscriptions and payment handling
are unchanged. Homepage pricing reads the existing `lib/plans.ts` (web Starter
EUR 10 / 5 active clients, Pro EUR 20 / 30 active clients). Purchasing still uses
the existing `/pricing` route, including its current-plan protections.

The design uses real screenshots and the Wings mobile theme: navy `#0F172A`
backgrounds, `#1E293B` surfaces and `#2DD4BF` teal accents. Blue and gold details
echo the logo. The nutrition band uses the app's light background `#F8FAFC`.
There are no lime accents or black page backgrounds. Motion is restrained and
navigation is responsive.
No invented interface, testimonials, business metrics or demo videos are used.

## Asset audit

All 32 files in the nine supplied directories were inspected visually and by
metadata/hash. All are 1290 x 2796 PNGs, with no byte-identical duplicates or
low-resolution files. Most captures show the trainer workspace. Client-profile
screens are trainer views of their clients, not invented client-app screens.
The translated meal detail demonstrates localized content. Related variants
represent meaningful interface states rather than exact duplicates.

The selected captures are exported as 780px-wide WebP copies. Only the 132px
iOS status bar is removed; application pixels are not altered. Device frames
preserve aspect ratio. Compositions deliberately overlap some phones; full
source UI remains in the optimized files. Original files remain untouched in
`C:\Wings Website`.

| Original               | Optimized file         | Homepage use                                            |
| ---------------------- | ---------------------- | ------------------------------------------------------- |
| Dashboard/IMG_1358.PNG | dashboard.webp         | Hero, client-management showcase, sharing artwork       |
| Clients/IMG_1359.PNG   | clients.webp           | Client-management showcase                              |
| Clients/IMG_1361.PNG   | client-profile.webp    | Prepared alternate profile capture                      |
| Workout/IMG_1368.PNG   | workout.webp           | Hero, workout programming, demo poster, sharing artwork |
| Workout/IMG_1363.PNG   | exercises.webp         | Workout programming                                     |
| Workout/IMG_1366.PNG   | set-types.webp         | Workout-template tab                                    |
| Templates/IMG_1362.PNG | templates.webp         | Workout-template tab                                    |
| Nutrition/IMG_1371.PNG | nutrition.webp         | Nutrition showcase, demo poster                         |
| Nutrition/IMG_1373.PNG | meal.webp              | Hero and nutrition showcase                             |
| Nutrition/IMG_1374.PNG | portions.webp          | Nutrition-template tab                                  |
| Nutrition/IMG_1376.PNG | nutrition-mode.webp    | Nutrition-template tab                                  |
| Progress/IMG_1380.PNG  | progress.webp          | Progress showcase and demo poster                       |
| Progress/IMG_1386.PNG  | measurements.webp      | Prepared alternate measurement capture                  |
| Progress/IMG_1382.PNG  | photos.webp            | Prepared alternate photo-slot capture                   |
| Chat/IMG_1388.PNG      | chat.webp              | Communication showcase                                  |
| Chat/IMG_1387.PNG      | conversations.webp     | Prepared alternate inbox capture                        |
| Payments/IMG_1389.PNG  | packages.webp          | Payments showcase                                       |
| Payments/IMG_1390.PNG  | package-list.webp      | Payments showcase, first screenshot                     |
| Payments/IMG_1391.PNG  | payment-history.webp   | Payments showcase                                       |
| Languages/IMG_1395.PNG | languages-italian.webp | Multilingual showcase, with Italian selected            |
| Languages/IMG_1396.PNG | translated-meal.webp   | Multilingual showcase                                   |

All optimized files are in `public/product/`. The 21 screenshot copies total
approximately 1.03 MB, compared with 13.05 MB for their originals. Next/Image adds
responsive sizes, lazy loading below the fold and eager hero loading.

Other inspected files: Languages/IMG_1392 and IMG_1394 are alternate language
states; Nutrition/IMG_1369 and IMG_1379 are empty-builder and ingredient-list
states; Workout/IMG_1364, IMG_1365 and IMG_1367 are exercise and set-editor
variants; Progress/IMG_1381 is an alternate
chart/measurement state. Progress/IMG_1383, IMG_1384 and IMG_1385 contain personal
body-photo comparisons and are intentionally not copied into public marketing
assets. No public use of identifiable progress photos is needed for this design.

Regenerate assets, posters and `public/og-image.png` with:

```sh
node scripts/prepare-marketing-assets.mjs "C:/Wings Website"
```

This uses Sharp already installed with Next.js; no dependency was added.

## Verified claims and links

- App Store: https://apps.apple.com/app/wings-fly-to-your-goals/id6763399605
- Google Play: https://play.google.com/store/apps/details?id=com.wings.flytoyourgoals
- The app's `app.json` confirms the production package `com.wings.flytoyourgoals`.
- `CoachSync/WATCH_APP.md` confirms the active-workout Apple Watch companion.
- Supplied screenshots verify workout/set templates, meal quantities and targets,
  client records, scheduling, progress, chat, packages and six language options.
- No MyFitnessPal or restaurant integration was established from the supplied
  screenshots or inspected documentation, so neither is advertised.
- Trial wording refers specifically to the existing 14-day web offer; app-store
  pricing and eligibility are qualified. Client coaching packages are separate
  from the free client app.

## Future demo videos

Configuration lives in `lib/marketing.ts`, in `productDemos`. The reusable
`components/DemoSection.tsx` renders screenshot posters and a clear coming-soon
label while each entry's `src` is `null`. There is no pretend play control.

Place future MP4s in `public/videos/` and set the corresponding entry:

```ts
src: "/videos/build-a-workout.mp4",
captions: "/videos/build-a-workout.en.vtt", // optional caption file
```

An HTTPS MP4 URL is also supported. Native accessible browser controls,
inline mobile playback, the same poster/aspect ratio and optional captions are
activated automatically. Videos do not autoplay or preload. No footage is
generated or supplied by this redesign.

## Checks

Run `npm run lint` and `npm run build`. Browser QA covers desktop/mobile layout,
image rendering, anchors, native FAQ disclosures, template mouse/keyboard
interaction, mobile navigation, reduced motion and public route availability.
Both commands passed, as did all 12 existing account-deletion tests. Playwright
with headless Microsoft Edge verified the optimized production build locally at
320, 375, 390, 768, 1024, 1440 and 1920px widths: no horizontal overflow, broken
images or browser JavaScript errors. All 12 tested public routes returned HTTP 200. Desktop/mobile screenshots were visually inspected. The temporary production
test server was stopped; the development preview remains at port 3000.
Live authenticated checkout, app installation and store purchases require a real
account/device and are outside this visual redesign. No backend writes or paid
transactions are performed by the checks. Production is deliberately unchanged.

## Files changed

- `app/page.tsx`: homepage composition, metadata and structured data.
- `app/layout.tsx`: load the marketing stylesheet alongside existing styles.
- `app/marketing.css`: responsive marketing design and shared navigation/footer.
- `components/Hero.tsx`, `ProblemSolution.tsx`, `Features.tsx`, `HowItWorks.tsx`,
  `DemoSection.tsx`, `PricingSection.tsx`, `FAQ.tsx`, `FinalCTA.tsx`: redesigned
  homepage sections.
- `components/Navbar.tsx`, `components/Footer.tsx`: navigation and footer.
- `components/marketing/MarketingUI.tsx`: shared section headings.
- `components/marketing/ProductPhone.tsx`: real-screenshot device frames.
- `components/marketing/StoreLinks.tsx`: shared official app-download links.
- `components/marketing/TemplateShowcase.tsx`: accessible interactive templates.
- `components/marketing/LanguageShowcase.tsx`: real multilingual examples.
- `components/marketing/PaymentShowcase.tsx`: all three payment captures, fully
  visible side by side on desktop, with touch/keyboard scrolling and arrow
  controls on mobile. The package list appears first.
- `hooks/useScrollReveal.ts`: reduced-motion handling and observer cleanup.
- `lib/marketing.ts`: screenshot, download and future video configuration.
- `scripts/prepare-marketing-assets.mjs`: reproducible local asset preparation.
- `public/product/`: optimized screenshots and three screenshot-based posters.
- `public/og-image.png`: real-product social sharing artwork.
- `docs/marketing-redesign.md`: asset audit, files, preview and video handoff.
- Removed obsolete `components/AppPreviewSection.tsx` and
  `components/ExperienceSection.tsx`, replaced by authentic product showcases.

Only the three future demonstration MP4s are missing. All screenshot categories
were supplied, inspected and used; original source materials were not changed.
