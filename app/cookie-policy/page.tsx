import { localizedPageMetadata } from "@/lib/i18n/metadata";
import Localized from "@/components/i18n/Localized";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import PageStructuredData from "@/components/seo/PageStructuredData";
export async function generateMetadata() {
  return localizedPageMetadata("/cookie-policy");
}
const SUPABASE_STORAGE_KEY = "sb-btvjimmubdgjxbfxeyxg-auth-token";
export default function CookiePolicyPage() {
  return (
    <Localized>
      <div className="min-h-screen">
        <PageStructuredData path="/cookie-policy" />
        <main className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8">
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 overflow-hidden"
          >
            <div
              className="absolute left-1/3 top-1/4 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-10"
              style={{
                background:
                  "radial-gradient(circle, #3B82F6 0%, transparent 70%)",
                filter: "blur(80px)",
              }}
            />
            <div
              className="absolute bottom-1/4 right-1/4 h-[460px] w-[460px] rounded-full opacity-[0.07]"
              style={{
                background:
                  "radial-gradient(circle, #10B981 0%, transparent 70%)",
                filter: "blur(80px)",
              }}
            />
          </div>

          <div className="relative z-10 mx-auto max-w-3xl">
            <div className="mb-12 flex flex-col items-center gap-4 text-center">
              <Link href="/">
                <Image
                  src="/wings-logo.png"
                  alt="Wings"
                  width={64}
                  height={43}
                  className="h-auto object-contain drop-shadow-[0_0_24px_rgba(59,130,246,0.4)]"
                  priority
                />
              </Link>
              <div>
                <h1 className="text-4xl font-extrabold text-white">
                  Cookie Policy
                </h1>
                <p className="mt-2 text-sm text-slate-500">
                  Last updated: 1 December 2026
                </p>
              </div>
            </div>

            <div className="mb-12 rounded-lg border border-emerald-400/20 bg-emerald-400/[0.06] p-5 sm:p-6">
              <p className="text-sm font-semibold text-emerald-300">
                Current website storage summary
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                Wings does not deliberately set first-party tracking cookies
                during ordinary browsing without optional tracking consent.
                Supabase sign-in and verified deletion requests use browser
                localStorage. Optional Google Analytics 4 is available only when
                configured by Wings and accepted by you. Meta Pixel is available
                only after separate marketing consent. Your choices are stored
                separately from your login.
              </p>
            </div>

            <div className="prose-legal">
              <Section title="About This Policy">
                <p>
                  This policy describes the cookies and similar browser-storage
                  technologies actually used by{" "}
                  <a
                    href="https://wingsapp.fit"
                    className="text-cyan-400 hover:text-cyan-300"
                  >
                    wingsapp.fit
                  </a>
                  . It reflects the December 2026 implementation, including
                  optional consent-gated analytics and Meta advertising
                  measurement.
                </p>
                <p>
                  Cookies are small text records sent by a website and returned
                  by the browser with later requests. localStorage is a separate
                  browser feature that lets a website retain data on a device
                  without sending that data automatically with every request.
                </p>
              </Section>

              <Section title="First-Party Cookies">
                <p>
                  During ordinary browsing without optional tracking consent,
                  Wings does not deliberately set first-party tracking cookies.
                  If optional Google Analytics 4 is configured and you accept
                  analytics, Google&apos;s script may set first-party analytics
                  cookies as described below. Meta Pixel may set marketing
                  cookies only after separate consent. Rejecting optional
                  tracking does not prevent you from using the website.
                </p>
                <p>
                  Authentication is not implemented with a Wings session cookie.
                  It uses Supabase Auth and localStorage as described below.
                </p>
              </Section>

              <Section title="Website Language Preference">
                <StorageRecord
                  name="wings-language"
                  technology="Strictly necessary first-party preference cookie"
                  provider="Wings"
                  purpose="Remembers the website language you explicitly select. It is not used for analytics, advertising or identification."
                  contents="Only a supported language code: en, ro, it, de, fr or es."
                  retention="Up to one year, or until you clear it or choose another language. It is set only when you use the language selector, independently of optional tracking consent."
                />
                <p>
                  On a first visit, Wings can use the approximate country
                  supplied by its hosting provider and the browser language to
                  choose a language. Wings does not request GPS permission or
                  store precise location for this feature. An explicit language
                  URL and your manual choice take priority.
                </p>
              </Section>

              <Section title="Optional Google Analytics 4">
                <p>
                  When Wings configures a website Measurement ID, a choice
                  banner appears on public information pages. Google&apos;s
                  analytics script is not loaded before you accept. This is
                  basic consent mode: no Google analytics requests are sent
                  before consent. Advertising storage, advertising
                  personalization and Google Signals are disabled.
                </p>
                <p>
                  Analytics is limited to visits to public information pages.
                  Login, password reset, email confirmation, trainer pages,
                  billing callbacks, the waitlist form and the account-deletion
                  form are excluded. Wings&apos; page-view events omit query
                  values and fragments and do not include form values, email
                  addresses, authentication tokens or trainer/client records.
                  Google receives ordinary connection information when its
                  script loads. Public-page and referring-site information helps
                  Wings understand website use.
                </p>
                <StorageRecord
                  name="wings-coach-visitor-v1 and wings-coach-session-v1"
                  technology="First-party browser localStorage and sessionStorage"
                  provider="Wings"
                  purpose="Counts visits and repeat visits, deduplicates marketplace card impressions and relates eligible visits to coaching applications after separate Coach analytics consent."
                  contents="Random identifiers and timing information. Coaches receive aggregate statistics."
                  retention="The browser identifier is valid for up to 90 days. The tab session expires after 30 minutes without tracked activity. Turning off Coach analytics removes these browser identifiers and stops future collection."
                />
                <StorageRecord
                  name="_ga and _ga_* (only after analytics consent)"
                  technology="First-party browser cookies set by Google Analytics 4"
                  provider="Google"
                  purpose="Distinguishes visits and maintains analytics session information for optional public-page measurement."
                  contents="Analytics identifiers and visit/session information. These are not Wings authentication cookies."
                  retention="Wings requests a 180-day cookie lifetime and disables automatic lifetime extension. Browser restrictions and Google's session mechanisms may shorten retention. Rejecting or withdrawing analytics disables Wings tracking and removes matching accessible analytics cookies."
                />
                <p>
                  Google Analytics 4 on this website is separate from Google
                  Analytics for Firebase used in the mobile app. For
                  Google&apos;s processing details, read the{" "}
                  <a
                    href="https://policies.google.com/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-400 hover:text-cyan-300"
                  >
                    Google Privacy Policy
                  </a>
                  .
                </p>
              </Section>

              <Section title="Optional Meta Pixel Marketing Measurement">
                <p>
                  Meta Pixel is not loaded and no Wings Meta events are sent
                  before explicit marketing consent. It measures public-page
                  visits, app-download intent, successful waitlist submissions
                  and verified new web subscriptions. A click is not proof of
                  installation or mobile registration. Automatic event
                  detection, history tracking and automatic advanced matching
                  are disabled by this implementation.
                </p>
                <p>
                  Meta Platforms Ireland Limited receives ordinary technical
                  connection information, permitted public-page/campaign URLs,
                  identifiers and selected events after consent. Event
                  parameters never include names, email addresses, phone
                  numbers, account IDs, form contents or health records. Login,
                  recovery, confirmation, deletion, coaching forms and
                  coach-profile data are not tracked. A billing return is
                  eligible only after matching the pending checkout to an
                  authenticated, backend-confirmed new subscription and removing
                  its session identifier from the URL.
                </p>
                <StorageRecord
                  name="_fbp and, when applicable, _fbc"
                  technology="First-party cookies set by Meta Pixel after marketing consent"
                  provider="Meta"
                  purpose="Browser and ad-click attribution for consented advertising measurement."
                  contents="Pseudonymous browser/ad-click identifiers; not Wings authentication credentials."
                  retention="Controlled by Meta and browser restrictions; see Meta's current cookie information. Withdrawal stops future Wings Meta events and removes accessible matching cookies on the Wings domain."
                />
                <StorageRecord
                  name="wings-meta-checkout-v1; wings-meta-events-v1"
                  technology="Browser sessionStorage, not cookies"
                  provider="Wings"
                  purpose="Matches a recent website checkout return to backend-confirmed subscription state and avoids duplicate conversion events."
                  contents="A random event identifier, selected plan, checkout session reference, timestamp and one-way account fingerprint. These records are not sent as Meta event parameters."
                  retention="The pending checkout is accepted for at most two hours and removed after conversion. Deduplication records are limited to the last 20 event IDs in the tab's session. Browser session restore may retain sessionStorage. Withdrawal removes these markers."
                />
                <p>
                  The legal basis is consent under Article 6(1)(a) GDPR and
                  applicable rules on non-essential storage. You can refuse or
                  withdraw it via Cookie settings without losing access to
                  Wings. Withdrawal cannot undo information already processed by
                  Meta. See{" "}
                  <a
                    className="text-cyan-400 underline"
                    href="https://www.facebook.com/privacy/policy/"
                  >
                    Meta Privacy Policy
                  </a>{" "}
                  and{" "}
                  <a
                    className="text-cyan-400 underline"
                    href="https://www.facebook.com/policies/cookies/"
                  >
                    Meta Cookie Policy
                  </a>
                  .
                </p>
              </Section>

              <Section title="Your Cookie Preference Storage">
                <StorageRecord
                  name="wings-cookie-consent-v2"
                  technology="Browser localStorage, not a cookie"
                  provider="Wings"
                  purpose="Remembers separate explicit analytics and marketing choices. An older analytics-only record never grants marketing permission; the new banner requests a fresh choice."
                  contents="Analytics and marketing choices, language, notice version and time saved. It contains no account or form information. The old wings-analytics-consent-v1 record is removed when a new choice is saved."
                  retention="The choice is treated as expired after 180 days and a fresh choice is requested. The browser record may remain until replaced or you clear site data. No record is created before you choose."
                />
                <p>
                  When optional tracking is configured, use{" "}
                  <strong className="text-slate-300">Cookie settings</strong> in
                  the footer to change your choice. Withdrawing consent does not
                  erase data Google or Meta already received; contact Wings
                  about applicable privacy rights. If browser storage is
                  unavailable, Wings does not enable optional tracking because
                  it cannot save your consent.
                </p>
              </Section>

              <Section title="Supabase Authentication Storage">
                <StorageRecord
                  name={SUPABASE_STORAGE_KEY}
                  technology="Browser localStorage"
                  provider="Wings and Supabase"
                  purpose="Keeps a trainer signed in on the website and authorises access to trainer pricing, billing information, Stripe Checkout creation, and the Stripe Customer Portal. The same record can be created after a successful password reset when the reset flow establishes a Supabase session."
                  contents="Supabase session information, including an access token, refresh token, token expiry information, and associated user/session metadata."
                  retention="The localStorage record has no independent browser expiry date. Supabase refreshes it while the session remains valid. It is removed when the user signs out, and it can stop working when Supabase invalidates the session, after a password or security change, or when the user clears site data."
                />
                <p>
                  This storage is required only for authenticated trainer
                  features. Public pages and the waitlist can be viewed and used
                  without signing in. Blocking or deleting this record signs the
                  browser out and prevents authenticated billing features from
                  working until the trainer signs in again.
                </p>
                <p>
                  Supabase API requests use the stored access token in an{" "}
                  <code className="text-slate-300">Authorization</code> header.
                  Wings does not convert that token into a cookie.
                </p>
                <StorageRecord
                  name="wings-deletion-verification and wings-deletion-verification-code-verifier"
                  technology="Browser localStorage, not cookies"
                  provider="Wings and Supabase"
                  purpose="Verifies email ownership for the separate account-deletion request flow without replacing the ordinary trainer session."
                  contents="An isolated verification session and a PKCE code verifier used to exchange a single-use email link."
                  retention="The verifier is removed after a successful code exchange. The session is cleared after a successful request or local sign-out; uncompleted flow records may remain until replaced or cleared. The server accepts only a recent verified proof for a deletion request."
                />
              </Section>

              <Section title="Stripe Hosted Checkout and Billing">
                <p>
                  Wings does not embed Stripe.js, Stripe Elements, or a card
                  form on wingsapp.fit. When a trainer starts a new
                  subscription, the website redirects the browser to
                  Stripe-hosted Checkout. When a trainer manages an existing
                  subscription, the website redirects to Stripe&apos;s hosted
                  Customer Portal.
                </p>
                <p>
                  On Stripe&apos;s domains, such as{" "}
                  <code className="text-slate-300">checkout.stripe.com</code>{" "}
                  and <code className="text-slate-300">billing.stripe.com</code>
                  , Stripe may use temporary and longer-lived cookies, local
                  storage, device characteristics, and activity signals. Stripe
                  uses these technologies to operate its pages, maintain secure
                  sessions, remember relevant preferences, process payments, and
                  detect or prevent fraud. Stripe&apos;s policy also describes
                  functional and, where permitted and selected through
                  Stripe&apos;s controls, advertising cookies across
                  Stripe&apos;s services.
                </p>
                <p>
                  Stripe controls that storage on its own domains. Wings does
                  not set, read, or choose the names and expiry periods of
                  Stripe cookies. Current details and controls are available in
                  the{" "}
                  <a
                    href="https://stripe.com/legal/cookies-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-400 hover:text-cyan-300"
                  >
                    Stripe Cookies Policy
                  </a>
                  .
                </p>
              </Section>

              <Section title="Vercel Hosting">
                <p>
                  Vercel hosts and delivers wingsapp.fit. The current website
                  does not include the Vercel Web Analytics package, Vercel
                  Speed Insights, or a Vercel tracking script. Normal audited
                  production responses did not set a Vercel cookie in the
                  visitor&apos;s browser.
                </p>
                <p>
                  Vercel still processes ordinary server and network information
                  needed to deliver and protect the website, such as request
                  addresses, timestamps, user-agent information, and operational
                  logs. That server-side processing is not a cookie or browser
                  storage technology controlled by the Wings page.
                </p>
              </Section>

              <Section title="Forms and Temporary Page State">
                <p>
                  Waitlist form entries, password fields, validation messages,
                  loading states, and waitlist progress values are held only in
                  page memory while the relevant page is open. Wings does not
                  save those values to cookies, localStorage, sessionStorage, or
                  IndexedDB.
                </p>
                <p>
                  When a waitlist form is submitted, its contents are sent to
                  the Wings server and stored in Supabase. That database storage
                  is covered by the{" "}
                  <Link
                    href="/privacy-policy"
                    className="text-cyan-400 hover:text-cyan-300"
                  >
                    Privacy Policy
                  </Link>
                  ; it is not browser storage.
                </p>
              </Section>

              <Section title="Your Choices">
                <p>
                  You can remove the Wings Supabase session by using{" "}
                  <strong className="text-slate-300">Sign out</strong> on the
                  trainer billing page. You can also clear cookies and site data
                  for wingsapp.fit in your browser settings. Clearing
                  localStorage signs you out of the website but does not delete
                  your Wings account.
                </p>
                <p>
                  Browser controls for blocking all site storage may prevent
                  trainer login and billing features from working. Stripe
                  provides its own cookie controls on Stripe-hosted pages where
                  required.
                </p>
              </Section>

              <Section title="Changes to This Policy">
                <p>
                  If Wings changes its storage technologies, this policy will be
                  updated to describe the implementation. Optional analytics
                  requires your choice before it is enabled. Future
                  non-essential technologies will be described and appropriate
                  consent will be requested before use.
                </p>
              </Section>

              <Section title="Contact">
                <p>
                  For questions about this policy or the use of browser storage,
                  contact{" "}
                  <a
                    href="mailto:wings.app@yahoo.com"
                    className="text-cyan-400 hover:text-cyan-300"
                  >
                    wings.app@yahoo.com
                  </a>
                  .
                </p>
              </Section>
            </div>

            <div className="mt-12 rounded-lg border border-white/10 bg-white/[0.04] px-5 py-4 text-sm leading-6 text-slate-400">
              <p className="mb-1 font-semibold text-slate-300">Legal entity</p>
              <p>POENAR REMUS PERSOANĂ FIZICĂ AUTORIZATĂ</p>
              <p>
                B-dul Bucureștii Noi, 136, et. Parter, ap. 5, Sector 1,
                București, România
              </p>
              <p className="mt-1">
                <a
                  href="mailto:wings.app@yahoo.com"
                  className="text-cyan-400 hover:text-cyan-300"
                >
                  wings.app@yahoo.com
                </a>
                {" · "}
                <a
                  href="https://wingsapp.fit"
                  className="text-cyan-400 hover:text-cyan-300"
                >
                  wingsapp.fit
                </a>
              </p>
            </div>

            <div className="mt-8 border-t border-white/5 pt-8 text-center">
              <Link
                href="/"
                className="text-sm text-slate-500 transition-colors hover:text-slate-300"
              >
                Back to wingsapp.fit
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </Localized>
  );
}
function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Localized>
      <section className="mb-10">
        <h2 className="mb-4 border-l-2 border-cyan-500 pl-4 text-lg font-bold text-white">
          {title}
        </h2>
        <div className="space-y-3 pl-4 text-sm leading-7 text-slate-400">
          {children}
        </div>
      </section>
    </Localized>
  );
}
function StorageRecord({
  name,
  technology,
  provider,
  purpose,
  contents,
  retention,
}: {
  name: string;
  technology: string;
  provider: string;
  purpose: string;
  contents: string;
  retention: string;
}) {
  const fields = [
    ["Technology", technology],
    ["Provider", provider],
    ["Purpose", purpose],
    ["Contents", contents],
    ["Retention", retention],
  ];
  return (
    <Localized>
      <div className="overflow-hidden rounded-lg border border-white/10 bg-white/[0.025]">
        <div className="border-b border-white/10 px-4 py-3">
          <p className="break-all font-mono text-xs text-cyan-300">{name}</p>
        </div>
        <dl>
          {fields.map(([label, value]) => (
            <div
              key={label}
              className="grid gap-1 border-b border-white/[0.06] px-4 py-3 last:border-b-0 sm:grid-cols-[7rem_1fr] sm:gap-4"
            >
              <dt className="text-xs font-semibold uppercase text-slate-500">
                {label}
              </dt>
              <dd className="text-sm leading-6 text-slate-300">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Localized>
  );
}
