# Verified Wings account-deletion requests

Implemented locally; not deployed. No database migration or mobile deletion change.

## Flow and security boundary

`/delete-account` is public and server-rendered. The form uses the existing Wings
Supabase project's public key and email magic links with `shouldCreateUser: false`.
It uses PKCE, a separate `wings-deletion-verification` browser storage key, and no
automatic refresh. Open the link in the same browser used to request it. Supabase
exchanges the single-use code; opening the link never requests deletion.

After email verification, the user must check the acknowledgement and submit.
`POST /api/account-deletion-request` validates the bearer token with Supabase Auth
`getUser`, then checks its validated subject, email, role, expiry and recent email
authentication method (15 minutes). Password-only sessions are rejected. Because
Supabase's `otp` AMR also covers SMS, OTP sessions containing a phone identity are
rejected; those users should contact support. Explicit `magiclink` proofs are
accepted. The browser cannot select an account by passing another email or ID.

The route sends a verified request to `wings.app@yahoo.com` using Resend. The
verified identity and confirmation time are included, never the access token.
Resend's idempotency key deduplicates retries for the same verification within its
provider-supported retention window. Success means the delivery provider accepted
the request, not that the account was deleted. The client then signs out only its
isolated verification session. This does not call Wings' mobile-login registration
or change the active mobile installation.

No service-role credential is used anywhere in this feature. There is no public
deletion endpoint taking an email address. The route does not mutate account data.
Supabase handles verification-link rate limits and single-use codes. Configure
appropriate Auth email rate limits/SMTP and deployment-level abuse protection.
No email was sent during local validation; dependencies were mocked in tests.

## Deployment prerequisites (manual, not executed)

1. Confirm `NEXT_PUBLIC_SUPABASE_URL` and the public anon/publishable key point to
   the same project as the mobile app. The current local configurations match.
2. Add the exact `https://www.wingsapp.fit/delete-account` URL to Supabase Auth's
   redirect allowlist. If the apex domain serves the site, also allow its exact
   deletion URL or redirect it consistently. Add localhost only for local testing.
3. Verify the existing **Magic Link** email template uses `{{ .ConfirmationURL }}`
   and honors the supplied redirect. A hardcoded app deep link or token-only email
   template will not work with this link-based UI. Do not change signup/recovery
   templates. Confirm SMTP delivery, link expiry and rate limits in staging.
4. Set **server-only** `RESEND_API_KEY` in website hosting. Never use a
   `NEXT_PUBLIC_` prefix. Verify `support@wingsapp.fit` sender/domain and delivery to
   the monitored Wings mailbox. Configure failed-delivery monitoring in Resend.
5. Assign an operator to handle requests and settle the retention/completion policy.
   No completion SLA or blanket provider-erasure promise is invented by this page.
6. Deploy the website after review. No Edge Function or migration deployment is
   needed for this new flow. Existing mobile deletion backend must remain deployed.
7. Test known, unknown, expired, reused and wrong-browser links in staging. Verify
   opening a link alone sends no request, cross-account targeting is impossible,
   delivery failure is visible, and confirmation sends the correct verified ID.
8. Verify unauthenticated GET `/delete-account` returns 200 on the public domain
   and submit that URL in Play Console only after it is live and operational.

## Manual fulfillment — required, not automated here

Treat the authenticated website request as the request record. Confirm the original
delivery in Resend/support tooling rather than trusting forwarded email text.
Reconcile its account UUID and verified email against Supabase Auth. If the email
has since changed or evidence conflicts, reverify; do not delete by email lookup
alone. Retain a controlled record of consent, processing outcome and any retention.

The existing mobile Edge Function requires password reauthentication and an active
mobile installation. Do not bypass or weaken it for the web form. An authorized
operator must perform the existing deletion sequence through approved server-side
administrative tooling: storage scopes and verification from
`CoachSync/supabase/functions/delete-account/storage.ts`, existing relational RPC
`delete_account_relational_data`, then Supabase Admin Auth deletion. These are
privileged, destructive operations and require the verified request and operator
review; this change does not execute them or add an administrative console.

Preserve current semantics: do not soft-delete, change cascades, or delete another
trainer's client accounts. Explain external subscription cancellation, retained
provider records/backups and any legally required retention to the requester.
Notify the verified owner when fulfillment completes. If fulfillment cannot be
operationally supported, do not advertise this flow as operational in Play Console.

## Privacy review remaining

Only the account-deletion link and obvious Firebase provider labels were corrected.
The policy's “deactivate or delete” wording is broader than the app's physical
deletion implementation. Its broad precise-location statement is not supported by
an Android device-location integration. Retention categories/periods, provider
records, backups and mailboxes need owner/legal confirmation. “Web and Mobile
Analytics” and “Website Performance Monitoring / Firebase Crash Reporting” were
corrected to mobile Analytics, Crashlytics and Performance: the website has only
commented analytics placeholders. The policy covers photos, messages, health,
payments and notifications; the shared policy's RevenueCat description should be
read as iOS, not evidence of Android initialization. DeepL is already listed.
The policy also describes marketing-partner enrichment, targeted advertising and
advertising tracking; those practices are not established by the inspected app
code and conflict with the stated no-advertising scope if read as active practices.
The owner should reconcile them with any actual off-app marketing operations.
Verified deletion-request correspondence should be reviewed in retention
disclosures. No legal promises or blanket no-sharing assertions were added.

## Local checks

`npm run lint`, `npm run build` (includes TypeScript), and
`node --test tests/deletion-request.test.ts`.

Tests use fake identities and mocked delivery. They never contact Supabase or
Resend and do not delete accounts or send mail.
