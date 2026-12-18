# Website languages

Wings supports English, Romanian, Italian, German, French and Spanish on the
marketing, pricing, support, waitlist, legal, account recovery and billing UI.
No live translation service, widget, API key or new package is required.
User-entered values and trainer-authored content are not sent for translation.

## Language selection

- An explicit URL, such as `/ro/pricing`, always wins.
- Otherwise an explicit `?lang=it` is respected, followed by the saved language.
- On a first visit the country supplied by Vercel selects the language for
  countries with a clear default (including Romania and Italy).
- Multilingual or unsupported countries fall back to the browser's weighted
  Accept-Language preferences, then English.
- The language selector saves only a supported language code in `wings-language`,
  a functional SameSite=Lax cookie lasting up to one year. It is not marketing
  consent. Merely visiting does not write this cookie or enable tracking.
- Cookies can be unavailable: an explicit language URL still works.
- Bots accessing an unprefixed public URL get English and localized alternates.

The eight public page families have six explicit URL versions. `proxy.ts` uses
temporary, non-cacheable redirects only for unprefixed public page URLs.
Localized routes reuse the existing page components through
`app/[locale]/[[...segments]]/page.tsx`; they do not rewrite back into a redirect.
Unsupported locale/path combinations return the normal 404.

Original reset-password, confirmation, login, trainer and Stripe return URLs are
not automatically redirected. Their query parameters are untouched. Explicit
localized versions are also available. APIs, assets, app deep links and Stripe
Checkout/Portal URLs are never localized. Client-side auth navigation retains
the selected language without changing Supabase identity or billing logic.

## Copy and rendering

`messages/{en,ro,it,de,fr,es}/{ui,privacy,terms,cookies}.json` contains the static
catalogs. Only the selected UI catalog and, when needed, the relevant legal
catalog are passed to the page. Other languages are not bundled into the
browser's application code. English keys are normalized static source copy;
`messages/source-manifest.json` records its original locations.

`LocaleProvider` supplies the server-selected language during SSR and hydration.
`Localized` renders catalogued text and descriptive attributes as normal React
HTML, without a DOM-replacement effect or translation-network request. It keeps
IDs, handlers, input values, technical attributes and API payloads unchanged.
`translate="no"` or `data-no-translate` protects identity/user-authored text.
Private messages or arbitrary new backend messages are not machine-translated.

The Terms page keeps all 41 original sections and stable anchors. Link-bearing
paragraphs are translated before being converted to clickable links. Company
identity, contact addresses, technical storage names, prices, trial length,
client limits and numeric legal content are preserved. Cookie Policy documents
the functional language cookie. The existing six-language Meta notice is kept
separate and opens the current language by default.

The existing coach/marketplace translations are reused. Coach-authored profile
text is not automatically rewritten. Marketplace legal links retain its chosen
language; its existing `?lang=` navigation remains valid.

### Editorial review

The additional catalogs were prepared with machine-assisted translation and
targeted manual corrections for the main copy, legal headings, brands, numbers
and technical identifiers. They are editable static text, not certified legal
translations. Before publishing, have native speakers review the languages,
especially the complete Privacy Policy and Terms. Automated tests cannot prove
legal equivalence or idiomatic quality. The original English content remains
available at `/en/...`; no new precedence clause was added to the legal terms.

## SEO and consent

The HTML language, metadata, canonical URL, Open Graph locale, hreflang links
and JSON-LD follow the requested language. Each page advertises all six versions
and an English x-default. Sitemap includes the 48 localized public URLs and
preserves the existing public coach entries. Private/auth/billing routes remain
noindex and outside the sitemap.

GA4 and Meta URL guards recognize locale prefixes without widening the public
allowlist. Marketing consent remains mandatory before any Meta request. Download
events report the actual page language. Country selection never grants consent,
requests GPS, stores an IP address, or modifies authentication storage.

Reading the request language in the root layout makes HTML request-rendered
rather than statically generated. Fonts and images remain optimized/self-hosted;
translation catalogs are split by legal page to avoid loading all policies on
the homepage. If further caching is added, cache by explicit locale and never
cache geo/cookie redirects across visitors.

## Maintenance and checks

Add new static copy to English and all five translated catalogs. Known edited
copy lives in `messages/overrides.json`; legal headings in
`messages/legal-headings.json`. Run `node scripts/apply-translation-overrides.mjs`
after changing those files. Do not translate plan keys, record identifiers,
storage names, URLs, registered entity names or user-supplied values.

```powershell
npm run lint
npm run typecheck
npm test
npm run build
# Playwright is supplied by the separate test runtime, not a production dependency.
$env:NODE_PATH = '<directory containing playwright>'
node scripts/verify-i18n.mjs
node scripts/verify-meta-pixel.mjs
```

The i18n browser suite checks the 48 public pages, all 41 Terms sections and
anchor targets, 12 desktop/mobile layouts, language selection/persistence,
token-link preservation, sitemap entries and the absence of pre-consent Meta
requests. Meta's suite intercepts Meta and mocks backend responses; no real
conversion, account signup, waitlist write or payment is required.

Development examples: `http://localhost:3000/ro`, `/it`, `/de`, `/fr`, `/es`, `/en`.
Country headers are provided by Vercel in production; localhost normally uses
the browser language. Production publication is a separate step.
