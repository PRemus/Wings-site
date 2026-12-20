# Meta Pixel: consent and conversion tracking

Implemented 1 December 2026. No Conversions API, server credentials, automatic
advanced matching, automatic button/form events, or mobile SDK was added.

## Audit

- Next.js App Router. The existing analytics-only consent banner was replaced,
  not duplicated. GA4 keeps its independent analytics choice.
- Downloads use `components/marketing/StoreLinks.tsx`. Free-plan CTAs open
  `/#download`; the main Start free trial CTA opens `/pricing`, not a store.
- Account registration happens in the mobile app. The website has a waitlist
  form and a Stripe return at `/billing/success`.
- The committed marketing/legal pages are English. The new banner and the
  supplemental Meta privacy notice support English, Romanian, Italian, German,
  French, and Spanish. This does not translate the rest of the Privacy Policy.
- Existing uncommitted marketplace work is not part of this release.

## Configuration and consent

Set `NEXT_PUBLIC_META_PIXEL_ID` locally in `.env.local` and in Vercel, then rebuild.
See `.env.example`. The ID is public configuration, not a server secret. An
absent/malformed ID disables Meta without breaking downloads, auth, or billing.

The first banner shows equally prominent Accept all/Reject all and explains that
Accept all includes Meta Pixel advertising measurement. No checkbox is required.
Customize choices and footer Cookie settings expose separate unchecked optional
categories and Save choices. Nothing is enabled merely by opening settings.
The selection is stored only after an
explicit action, under `wings-cookie-consent-v2` in localStorage for up to 180
days. Legacy GA consent is not upgraded into marketing consent. Footer Cookie
settings can reopen it. Storage failure disables optional tracking.

No Meta script, image pixel, preconnect, or request is rendered before marketing
consent. After consent, Next Script loads fbevents.js with afterInteractive.
Withdrawal revokes consent, deletes accessible \_fbp/\_fbc cookies and optional
conversion markers, and reloads once to unload the executed SDK. It does not
erase data already processed by Meta or affect Supabase authentication storage.

Only allowlisted public marketing URLs are tracked. Auth/reset/confirmation,
trainer/private/coaching/deletion routes, unknown query parameters, sensitive
referrers, and unverified billing returns are excluded. UTM parameters are
removed from the current URL after consent and before Pixel initialization to
avoid sending uncontrolled text in the SDK's automatic page URL. A valid fbclid
is retained. No raw email, name, phone, form contents, health data, auth token,
trainer ID or Checkout Session ID is passed to Meta event parameters.

Keep automatic advanced matching and automatic event detection disabled in
Meta Events Manager too. Account-side event rules can otherwise change the
effective collection beyond the explicit implementation in this repository.

## Events

| Event                | Trigger                                                     | Parameters                                       |
| -------------------- | ----------------------------------------------------------- | ------------------------------------------------ |
| PageView             | Initial consented load and client-side public route changes | actual page language                             |
| ViewContent          | `/` and `/pricing`                                          | fixed content_name, language                     |
| Lead                 | App Store / Google Play links in StoreLinks                 | store ios/android, source store_button, language |
| Lead                 | Get Wings Free link to download options                     | source download_cta, language; no invented store |
| CompleteRegistration | Successful waitlist API response only                       | fixed content_name, language                     |
| Subscribe            | Verified new web subscription after checkout                | plan, value, currency EUR, language              |

Start free trial opens pricing; it is not misreported as a download or signup.
A store click is intent, not proof of installation or mobile registration.
No Purchase event is sent because the website does not have a verified invoice
amount. Subscribe has value 0 for a trial and the published monthly reference
price for an active subscription (10/50 EUR). The latter is not actual revenue:
promotions, taxes and invoice amounts are not inferred. Do not use it as payment
ROAS. A future backend payment integration should use verified invoice data.

Subscription attribution is optional and cannot block checkout. After the
existing Edge Function returns a genuine Stripe checkout URL, a temporary
sessionStorage marker contains a random event ID, session ID, one-way account
fingerprint, selected plan and timestamp. It expires after two hours.

On return, require the matching session ID and authenticated trainer, then read
the existing RLS-protected trainer_subscriptions row. Require a newly created
matching Stripe subscription in trialing/active state with an unexpired period.
Only then remove session_id from the address bar, enable the SDK, and emit
Subscribe. Polling is bounded; missing proof produces no conversion. Upgrades,
old/canceled rows, direct visits, other accounts, another tab, blocked storage,
or lack of marketing consent do not convert. No database or Edge Function
changes are needed. Production schema inspection confirmed the required fields
and a unique stripe_subscription_id index; no personal records were queried.

All events carry an eventID. Subscription events reuse their random checkout
event ID and are de-duplicated in memory and sessionStorage (last 20/tab).
`track`/`trackCustom` are typed, runtime-allowlisted and fail closed. Future CAPI
must share the same event_name/event_id; CAPI is not implemented here.

## Automated verification

Run npm run lint, npm run typecheck, npm test and npm run build.
`scripts/verify-meta-pixel.mjs` uses Playwright (external test runtime) and Edge:

```powershell
$env:NODE_PATH = '<directory containing playwright>'
node scripts/verify-meta-pixel.mjs
# Optional: $env:PREVIEW_URL = 'http://127.0.0.1:3001'
```

The browser suite intercepts Meta/Google with SDK stubs and mocks backend
responses; it sends no real Meta events, waitlist submissions or payments. It
checks no-consent/rejection, independent categories, withdrawal, storage errors,
legacy/expired choices, SPA de-duplication, download parameters, waitlist success
and failure, six mobile translations, private/token URLs, verified trial/active
subscriptions, stale/canceled rows and reload de-duplication. Screenshots are
written under the OS temp directory, not committed. Separate builds should also
verify the missing-ID case and the existing SEO/GA4 regression suite.

## Manual Meta checks

1. Install the official Meta Ads Data Advisor Chrome extension (formerly Meta
   Pixel Helper; an existing installation may have updated automatically). Use
   diagnostics only; do not enable automatic setup/CAPI/event detection. Disable blockers
   only for the test. In a fresh profile visit the deployed site. Before choosing
   or after Reject all, Network must show no facebook.com/facebook.net requests
   and Helper must show no loaded Wings Pixel.
2. Open Cookie settings and allow Marketing only. Check the configured Pixel ID,
   one PageView and one ViewContent on the homepage. GA need not load.
3. Click the iOS/Android store buttons. Inspect Lead parameters store and language.
   Navigate to pricing through a site link: one new PageView/ViewContent, no
   duplicate SDK. Test a genuine waitlist submission only if intended.
4. In Events Manager choose the correct Wings dataset/Pixel, open Test events,
   enter the public site URL and use Open website. Accept marketing in that
   browser and repeat navigation/download gestures. Browser test events should
   appear; event IDs must be present. UI labels may vary by account.
5. Test subscriptions only with a Stripe test environment/test trainer and a
   genuine checkout return. Trial Subscribe should be 0 EUR. An arbitrary success
   page visit, existing subscription, or failed checkout must not convert.
6. Withdraw via Cookie settings. Confirm accessible Meta cookies are gone, a
   single reload occurs, and no new Meta requests follow. Repeat on mobile.

Real delivery, domain/account permissions, blockers and Events Manager settings
must be checked by the account owner. Automated tests deliberately do not send
production conversions or claim full legal certification.

## Release files

Created:

- `.env.example`
- `components/analytics/BillingConversion.tsx`
- `components/analytics/CookieConsent.tsx`
- `components/analytics/MetaPixel.tsx`
- `components/analytics/MetaPrivacyNotice.tsx`
- `lib/cookie-consent.ts`
- `lib/cookie-copy.ts`
- `lib/meta-checkout-state.ts`
- `lib/meta-checkout.ts`
- `lib/meta-config.ts`
- `lib/meta-privacy-copy.ts`
- `lib/metaPixel.ts`
- `lib/site-language.ts`
- `scripts/verify-meta-pixel.mjs`
- `tests/meta-pixel.test.ts`
- `docs/meta-pixel.md`

Updated:

- `app/analytics.css`
- `app/billing/success/page.tsx`
- `app/cookie-policy/page.tsx`
- `app/layout.tsx`
- `app/privacy-policy/page.tsx`
- `app/waitlist/page.tsx`
- `components/Footer.tsx`
- `components/PricingPageContent.tsx`
- `components/PricingSection.tsx`
- `components/analytics/AnalyticsPreferencesButton.tsx`
- `components/marketing/StoreLinks.tsx`
- `lib/billing-functions.ts`
- `scripts/verify-seo.mjs`

Removed: `components/analytics/AnalyticsConsent.tsx` (replaced by the unified banner).

Local only: `.env.local` gets the supplied public Pixel ID and remains ignored.
No credentials are included in the commit. Unrelated existing work is excluded.

References: [Meta GDPR consent](https://developers.facebook.com/documentation/meta-pixel/implementation/gdpr),
[Meta Pixel reference](https://developers.facebook.com/documentation/meta-pixel/reference),
[Meta Ads Data Advisor / former Pixel Helper](https://developers.facebook.com/documentation/meta-pixel/support/meta-ads-data-advisor),
[EU cookies guidance](https://europa.eu/youreurope/business/growing/digitalising/online-privacy/index_en.htm).
