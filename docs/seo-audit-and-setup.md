# Wings SEO and AI search audit

Audit date: 18 November 2026. Implementation and verification are local only.
No commit, push, production deployment, DNS change or Google account change was
performed. The existing production release remains unchanged.

## 1. Findings before implementation

| Area               | Observed state                                                                                                                                               | Action                                                                                                    |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| Sitemap            | Production `/sitemap.xml` returned 404; no generator in repository                                                                                           | Added an explicit public-route allowlist and Next.js sitemap generator                                    |
| Robots             | Production `/robots.txt` returned 404                                                                                                                        | Added crawl policy and sitemap reference                                                                  |
| AI reference       | Production `/llms.txt` returned 404                                                                                                                          | Added concise and expanded public product references                                                      |
| Metadata           | Homepage and legal/support pages had useful metadata; pricing, cookie, deletion, waitlist and account utilities were incomplete or inherited homepage values | Centralized unique titles, descriptions, canonical, OG and Twitter metadata                               |
| Indexability       | Root layout allowed indexing by default, including account, auth and billing routes                                                                          | Default noindex; public pages explicitly opt in; utility metadata plus HTTP noindex headers               |
| Canonical host     | Existing legal/homepage canonicals used `www`, root metadata used apex                                                                                       | Standardized on `https://www.wingsapp.fit`                                                                |
| Redirects          | HTTP apex redirects 308 to HTTPS apex; HTTPS apex redirects **307** to `www`                                                                                 | Preserved hosting behavior; recommend changing the hosting-domain redirect to permanent 308               |
| Social cards       | Existing real-product OG artwork worked; several routes inherited homepage social titles/URLs                                                                | Generated per-route social metadata, reusing the artwork                                                  |
| Structured data    | Homepage Organization/SoftwareApplication existed                                                                                                            | Preserved verified facts; added WebSite, WebPage, appropriate breadcrumbs and synchronized FAQPage data   |
| Headings           | Homepage hierarchy was sensible; waitlist success state replaced the only H1 with an H2                                                                      | Preserved hierarchy and made the waitlist success heading an H1                                           |
| Images             | Real optimized WebP screenshots, Next/Image dimensions and lazy loading already worked; meaningful captures had descriptive alt text                         | Reused assets; reserved high fetch priority for the central hero image                                    |
| Links              | Footer already linked product, billing, support and all legal pages                                                                                          | Preserved links; added useful branded 404 links and permanent legacy legal aliases                        |
| Language           | HTML and website content are English; app supports six languages                                                                                             | No invented Romanian website or hreflang alternatives                                                     |
| Search Console     | No HTML verification integration; **a Google verification TXT record already exists at wingsapp.fit**                                                        | Added optional meta verification; account/property verification cannot be confirmed without Google access |
| Analytics          | Only commented placeholders; no active GA4, Meta Pixel, Vercel Analytics or consent interface in website code                                                | Replaced placeholders with optional consent-gated GA4                                                     |
| Cookie disclosures | Old policy said no analytics integration and only one auth record                                                                                            | Documented conditional GA4, choice storage and the existing isolated deletion-verification storage        |

The current site already had HTTPS, mobile layouts, a fast static marketing
architecture, Geist font optimization, actual product screenshots, an accurate
pricing configuration, useful long-form legal content and a public support page.
These were reused instead of replaced.

## 2. Indexable pages and canonical policy

`lib/seo.ts` is the single route registry for generated metadata and discovery.
`app/sitemap.ts` maps **only** its eight public entries. No account or API route
is discovered automatically from the filesystem. Adding a future public page
requires an explicit registry entry and `createPageMetadata` at that route.
No artificial last-modified dates or change frequencies are generated.

| Indexable public page                             | Canonical path      |
| ------------------------------------------------- | ------------------- |
| Wings personal trainer app                        | `/`                 |
| Trainer pricing                                   | `/pricing`          |
| Support                                           | `/support`          |
| Mailing list / early-access updates               | `/waitlist`         |
| Privacy Policy                                    | `/privacy-policy`   |
| Terms of Service                                  | `/terms-of-service` |
| Cookie Policy                                     | `/cookie-policy`    |
| Public account-deletion instructions/request page | `/delete-account`   |

All canonical URLs use `https://www.wingsapp.fit`, without query values or URL
fragments. Next.js may serialize the root canonical without a final slash;
`https://www.wingsapp.fit` and `https://www.wingsapp.fit/` identify the same root.

The eight utility pages have unique metadata but are **not indexable**:
`/login`, `/reset-password`, `/confirm`, `/trainer/billing`,
`/trainer/connect/return`, `/trainer/connect/refresh`, `/billing/success`,
`/billing/cancel`. All `/trainer/*`, `/billing/*`, the auth routes and `/api/*`
also receive `X-Robots-Tag: noindex, nofollow`.

Utility HTML is deliberately not blocked in robots.txt: a crawler must fetch a
page to read its noindex directive. API crawling is disallowed. Robots directives
are not authentication. Existing Supabase session checks and database controls
are unchanged; no private trainer or client records are added to HTML, schemas,
sitemaps or AI reference files. This task did not perform an authenticated RLS or
payment-security audit.

The branded 404 returns HTTP 404 and noindex, rather than redirecting unknown
URLs to the homepage. `/privacy` and `/terms` are permanent 308 aliases of the
existing legal pages. Existing billing and mobile return URLs are preserved.

## 3. Structured data and AI discovery

- Root layout: Organization and WebSite, with stable IDs and real contact details.
- Homepage: SoftwareApplication and WebPage, using real app-store URLs and existing
  EUR 10 / EUR 20 website plan configuration. No invented ratings or reviews.
- Other public pages: WebPage and a two-item BreadcrumbList, using the actual
  home-to-page navigation relationship. No meaningless one-item homepage breadcrumb.
- FAQ: visible questions and FAQPage JSON-LD both read `lib/faqs.ts`.
- JSON-LD escapes script-closing characters and is verified to round-trip safely.
- `/llms.txt` and `/llms-full.txt` are generated static text resources. They cover
  verified features, audiences, platforms, language support, pricing distinctions,
  official links and factual limitations, without account routes or credentials.

The wildcard robots rule permits public crawling by Googlebot, Bingbot,
OAI-SearchBot, GPTBot, ClaudeBot, Claude-SearchBot and PerplexityBot; there is no
named-agent rule that accidentally discards the common restrictions. Hosting
firewall/bot protection settings must also permit legitimate crawlers. Search
bots and training bots are different services; allowing them is not a guarantee
of indexing, citations or recommendations.

Google's current AI-search guidance says it does not use llms.txt as a special
ranking input. Accessible HTML, meaningful content, canonical consistency and
ordinary indexing matter first. FAQ markup is valid descriptive data, but Wings
is not being promised Google's restricted FAQ rich results. Software markup also
does not manufacture eligibility or review stars in the absence of genuine reviews.

The homepage SEO title now clearly identifies a personal trainer app and online
coaching software. The hero explanation and first FAQ naturally identify that
audience. Existing workout, nutrition, progress and client-management sections
already cover the related topics. No keyword stuffing or hidden SEO text was
added. No thin `/features`/`workout-planning` clones were created solely to target
more keywords; dedicated pages should add distinct workflows and original detail.

## 4. GA4 implementation and consent

With no valid `NEXT_PUBLIC_GA_MEASUREMENT_ID`, no analytics script, analytics
banner or analytics preference storage is activated. A public Measurement ID is
configuration, not an account credential. No secret or Google account credential
is hardcoded.

When configured, basic consent mode is used:

1. Public information pages offer equally accessible accept and reject controls.
   Google receives no request before acceptance, including no denied-consent ping.
2. An explicit choice is saved in `wings-analytics-consent-v1` localStorage. It is
   treated as expired after 180 days. Blocked or corrupt storage does not enable
   measurement. The footer reopens the preference controls.
3. Acceptance loads exactly one async gtag script. Default automatic page views
   are disabled; explicit page-view events are sent once per public pathname.
4. Advertising storage, advertising personalization and Google Signals stay off.
   The integration requests a 180-day cookie lifetime without automatic extension.
5. Auth, trainer, billing, waitlist and deletion-form paths are excluded. Unknown
   query keys and token-like fragments also prevent initialization/measurement.
   Allowed marketing UTM query values and normal fragments are never forwarded in
   page-view payloads. Referring URLs are reduced to a safe public path or origin.
6. Withdrawal disables the measurement ID, updates consent and clears accessible
   `_ga` / `_ga_*` cookies. Supabase authentication storage is unaffected.

This implementation measures public page visits, not private app usage, form
contents, checkout completion, trainer records or client progress. Website GA4
is distinct from the mobile app's Firebase Analytics. No additional advertising
or automatic interaction tracking is included.

Cookie Policy and only the relevant Privacy Policy tracking disclosures/provider
entry were updated to describe this implementation. The Terms' 41 legal sections
were checked against the original structured source and their text is unchanged.

## 5. Exact manual setup

### Google Search Console

1. Sign in at https://search.google.com/search-console with the owner account.
2. Check for the **Domain property `wingsapp.fit`**. A Google verification TXT
   already exists in DNS; retain it. Its presence does not prove that the current
   Google account has access. Use the account/property ownership controls if needed.
3. If a new verification record is requested, copy the exact Google-provided value
   to the active DNS provider. Do not replace existing Vercel or mail records.
4. Alternatively, use the URL-prefix property `https://www.wingsapp.fit/` and the
   HTML-tag verification method. Put only the tag's content token in the hosting
   environment as `GOOGLE_SITE_VERIFICATION`, then deploy the reviewed code. The
   root metadata emits the tag on public pages; there is no need for a widget.
5. **After an approved deployment**, check that
   `https://www.wingsapp.fit/sitemap.xml` and `/robots.txt` return 200, and submit
   that exact sitemap URL in Search Console's **Sitemaps** screen.
6. Inspect the homepage and `/pricing` with **URL Inspection > Test live URL**.
   Check the selected canonical, rendered content and indexing eligibility.
   Request indexing for those principal pages, not account/callback URLs.
7. Monitor **Page indexing**, **Performance**, **Core Web Vitals** and supported
   structured-data reports. Verification and sitemap submission are not completed
   by this code change or this chat.

Optional Bing setup: use Bing Webmaster Tools to import the verified Search
Console property or set `BING_SITE_VERIFICATION` to Bing's exact meta-token, deploy
and verify in Bing. Submit the same sitemap. No Bing account change was performed.

### Google Analytics 4

1. Open https://analytics.google.com and choose/create the appropriate GA4 property.
   In **Admin > Data streams**, add/select a **Web** stream for
   `https://www.wingsapp.fit`. Use a web-stream Measurement ID, not a Firebase app ID.
2. **Before enabling the tag**, turn off Enhanced Measurement in this web stream,
   including automatic history-change page views, form interactions and outbound
   clicks. The audited integration sends explicit sanitized page views; turning on
   extra automatic measurements would change that data-collection scope.
3. Keep Google Signals and advertising personalization off unless separately
   designed, disclosed and reviewed. Configure Google-side data retention and
   account/data-sharing choices appropriate for the business.
4. Set `NEXT_PUBLIC_GA_MEASUREMENT_ID=G-<your-real-web-stream-id>` in the hosting
   project's appropriate environment. For local testing use `.env.local`. No value
   was added to the real local or Vercel environment during this task.
5. Deploy only after review/approval. Remove any separately installed gtag/GTM/GA
   integration so there is still one implementation.
6. In a fresh browser, reject analytics and confirm DevTools shows no Google tag
   request. Accept analytics, then check GA4 **Realtime** or Tag Assistant for one
   public page view. Check SPA navigation does not duplicate views. Reopen footer
   preferences, reject, and verify that tracking stops and `_ga` cookies clear.
7. Confirm login, password-reset/confirmation, trainer/billing, waitlist and
   deletion-request pages produce no website page-view events. Repeat after any
   future analytics or routing change. Link Search Console to GA4 if useful.

IDs/tokens need a new deployment to be reflected in statically generated pages
and client bundles. Consent is not a substitute for reviewing actual Google-side
settings and the site's privacy disclosures.

## 6. Validation performed

- `npm run lint`, `npm run typecheck`, `npm test` and production build.
- 22 Node tests passed: 12 existing deletion-request tests plus 10 SEO/consent tests.
  Native TypeScript test execution requires Node 22.18+; this task used Node 24.
- Built/tested both unconfigured analytics and a configured build using fake
  `G-SEOTEST123`, `SEO_GOOGLE_TEST` and `SEO_BING_TEST` values. Every Google request
  in the configured consent test was intercepted and locally stubbed; no real
  analytics event or account verification was sent.
- Both builds: 8 public and 8 utility HTML routes returned 200 with unique titles,
  descriptions, correct canonicals, OG and Twitter data. Public H1 counts, parsed
  JSON-LD, visible FAQ/schema equality, robots directives and utility headers passed.
- Sitemap was parsed as XML and contained exactly the 8 approved public URLs.
  Robots, both AI text resources, legal redirects, API noindex/405 and 404/noindex
  behavior were checked over HTTP.
- Playwright/Edge tested 390px and 1440px layouts, real images, JavaScript errors,
  consent rejection/acceptance/revocation, one tag, SPA page views and private-route
  exclusion. Mobile and desktop hero dimensions match the pre-change captures.
- Terms content was AST-compared with HEAD: all 41 numbered sections and their
  legal strings were preserved.
- Local production observations had CLS 0 in both tested viewports. Warm-cache,
  unthrottled single-run LCP observations were below 0.4 seconds. These are **lab
  observations**, not a field Core Web Vitals pass or an SEO ranking claim. The
  pre-change cold development run included compilation and is not a fair speed
  comparison. Representative INP, field CWV and Lighthouse scoring were not verified.

The reusable browser check is `scripts/verify-seo.mjs` (requires a separate
Playwright installation, supplied by the desktop runtime here). Set `PREVIEW_URL`
for a local production server; `EXPECT_GA=1` enables configured-build checks and
expects the three fake test values above at both build and runtime. Unit tests do
not need Playwright. Test output/screenshots are temporary local audit artifacts,
not public assets. The final build has been restored without fake test IDs.

Not performed: production deployment, live Google/Bing account verification,
sitemap submission, external Rich Results Test against a deployed revision,
authenticated checkout, real payment operations or a mobile/backend security audit.
After deployment, use Google's Rich Results Test and Schema.org Validator for an
independent external check of supported markup. Schema validity and rich-result
eligibility are different; ratings/testimonials were not fabricated to satisfy a
validator.

## 7. Affected files

New discovery and page files:
`app/sitemap.ts`, `app/robots.ts`, `app/llms.txt/route.ts`,
`app/llms-full.txt/route.ts`, `app/not-found.tsx`.

New metadata-only layouts:
`app/login/layout.tsx`, `app/reset-password/layout.tsx`,
`app/confirm/layout.tsx`, `app/trainer/layout.tsx`, `app/waitlist/layout.tsx`.

New shared helpers/components:
`lib/seo.ts`, `lib/structured-data.ts`, `lib/faqs.ts`, `lib/llms.ts`,
`components/seo/StructuredData.tsx`, `components/seo/PageStructuredData.tsx`.

New analytics files:
`lib/analytics-config.ts`, `lib/ga4.ts`,
`components/analytics/AnalyticsConsent.tsx`,
`components/analytics/AnalyticsPreferencesButton.tsx`, `app/analytics.css`.

New validation/documentation:
`tests/seo.test.ts`, `scripts/verify-seo.mjs`, `docs/seo-audit-and-setup.md`.

Updated metadata/integration/content:
`app/layout.tsx`, `app/page.tsx`, `app/pricing/page.tsx`,
`app/support/page.tsx`, `app/privacy-policy/page.tsx`,
`app/terms-of-service/page.tsx`, `app/cookie-policy/page.tsx`,
`app/delete-account/page.tsx`, `app/billing/success/page.tsx`,
`app/billing/cancel/page.tsx`, `app/trainer/connect/return/page.tsx`,
`app/trainer/connect/refresh/page.tsx`, `app/waitlist/page.tsx`,
`components/FAQ.tsx`, `components/Footer.tsx`, `components/Hero.tsx`,
`components/marketing/ProductPhone.tsx`, `next.config.ts`,
`.env.local.example`, `package.json`.

No dependencies, database schema, Supabase settings, Edge Functions, Stripe logic,
auth credentials, login/reset/confirmation logic or coaching records were changed.

## 8. Recommendations by likely impact

1. **Highest:** deploy the reviewed revision, confirm existing Search Console
   ownership, submit the sitemap and inspect actual Google/Bing indexing. Change
   the existing apex-to-www hosting redirect from temporary 307 to permanent 308.
   Check Vercel bot/security settings if legitimate crawlers receive challenges.
2. **High:** publish original, useful feature/workflow material when there is enough
   detail to justify distinct `/workout-planning`, `/nutrition-coaching` or
   `/client-management` pages. Include real outcomes or case studies only with
   permission and evidence. Prefer useful content to many near-duplicate pages.
3. **High:** enable the reviewed GA4 web stream/consent settings and collect real
   acquisition/search data. Use Search Console and PageSpeed Insights to prioritize
   mobile field performance issues; there is no field data available in this chat.
4. **Medium:** add the real demonstration videos when available; prepare captions,
   accurate duration/posters and VideoObject markup at that time. Current previews
   correctly say coming soon and are not advertised as playable videos.
5. **Medium:** review the older waitlist's pre-launch wording now that the app is
   available, and review broader generic legal references against actual mobile
   and business practices. Avoid adding unverified claims for SEO.
6. **Later:** add real Romanian pages if localized acquisition is a priority. Only
   then add reciprocal hreflang and translated canonical/content, not hreflang
   pointing to the English page. Maintain app-store and public business details.

## Primary references

- Next.js metadata/sitemap/robots documentation bundled with Next 16.2.4 in
  `node_modules/next/dist/docs/`.
- Google noindex and robots interaction:
  https://developers.google.com/search/docs/crawling-indexing/block-indexing
- Google's AI search guidance (including llms.txt):
  https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- FAQ eligibility:
  https://developers.google.com/search/blog/2023/08/howto-faq-changes
- Google basic consent mode:
  https://developers.google.com/tag-platform/security/guides/consent?consentmode=basic
- Google manual page views and privacy settings:
  https://developers.google.com/analytics/devguides/collection/ga4/views
  https://developers.google.com/tag-platform/security/guides/privacy
- OpenAI crawler roles: https://developers.openai.com/api/docs/bots
- Anthropic crawler roles:
  https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler
- Perplexity crawlers:
  https://docs.perplexity.ai/docs/resources/perplexity-crawlers
- External validators after deployment:
  https://search.google.com/test/rich-results and https://validator.schema.org/
