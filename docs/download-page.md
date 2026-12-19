# Download destination

- Public destination and QR payload: https://www.wingsapp.fit/download
- Localized routes: /en/download, /ro/download, /it/download, /de/download,
  /fr/download and /es/download. The unprefixed page uses the existing locale
  detection without an extra language redirect or setting a cookie.
- iPhone/iPad: https://apps.apple.com/app/id6763399605 (no query parameters).
- Android: https://play.google.com/store/apps/details?id=com.wings.flytoyourgoals
  with incoming `utm_*` fields encoded inside Play's `referrer` when present.
  No fbclid, arbitrary query fields, or incoming referrer are forwarded.
- Desktop/unknown devices and crawlers: no automatic store navigation.
- One client-side navigation attempt after hydration, with same-window HTTPS
  badge anchors always present in the server HTML. No intents, popups, retries,
  cookie writes, added SDKs or tracking events.
- The root layout omits CookieConsent/MetaPixel on this page even with prior
  consent. Existing Meta and GA allowlists also exclude this route.
- Privacy Policy, coach pages, and application form logic are unchanged.

## Static assets

Original, unmodified official badges are served locally:

- https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg
- https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png

QR generation (no runtime QR service or dependency):

```powershell
npx --yes --package qrcode@1.5.4 qrcode -t png -o public/download/qr.png -w 368 -m 4 -e M https://www.wingsapp.fit/download
```

## Validation

`npm test`, `npm run lint`, `npm run typecheck`, `npm run build`.
`node scripts/verify-download.mjs` uses the project's existing external Playwright
test runtime (`NODE_PATH` if required); `PREVIEW_URL` targets a deployed build.
It intercepts store pages instead of installing apps or sending real ad events.
UA cases cover iPhone/iPad, desktop-mode iPad, Android, Facebook/Instagram UA
suffixes, desktop, unknown and crawler visitors. JavaScript-disabled cases test
server-rendered fallback badges. It checks all six locales, no tracking with
previous consent, no cookie writes, and Play referrer encoding.

These are browser emulation tests, NOT physical device tests. Before scaling ads,
manually open the URL on:

- iPhone: Safari, Instagram's in-app browser, Facebook's in-app browser.
- Android: Chrome, Instagram's in-app browser, Facebook's in-app browser.
- iPad including Request Desktop Website, and desktop Chrome/Safari.

Check store opening and manual badges if the in-app browser blocks navigation.
Scan the QR with each phone. Test a URL containing utm_source, utm_medium and
utm_campaign; ensure Android's referrer retains them and the Apple URL stays plain.
Passing a referrer does not itself verify install reporting in Play Console;
end-to-end attribution depends on the store/app's attribution setup.
