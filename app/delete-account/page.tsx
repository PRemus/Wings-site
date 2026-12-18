import Localized from "@/components/i18n/Localized";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import AccountDeletionForm from "@/components/AccountDeletionForm";
import { localizedPageMetadata } from "@/lib/i18n/metadata";
import PageStructuredData from "@/components/seo/PageStructuredData";
export async function generateMetadata() {
  return localizedPageMetadata("/delete-account");
}
export default function DeleteAccountPage() {
  return (
    <Localized>
      <div className="min-h-screen">
        <PageStructuredData path="/delete-account" />
        <main className="mx-auto max-w-3xl px-5 py-16 sm:py-24">
          <Link href="/" aria-label="Wings home">
            <Image src="/wings-logo.png" width={64} height={43} alt="Wings" />
          </Link>
          <p className="mt-8 text-sm font-semibold uppercase tracking-widest text-cyan-300">
            Your account, your choice
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Delete your Wings account
          </h1>
          <p className="mt-5 text-base leading-7 text-slate-300">
            Wings – Fly To Your Goals is provided by POENAR REMUS PERSOANA
            FIZICA AUTORIZATA. You can request deletion here without installing
            or signing into the Wings app.
          </p>
          <div className="my-9">
            <AccountDeletionForm />
          </div>
          <div className="space-y-8 text-sm leading-7 text-slate-400">
            <section>
              <h2 className="text-lg font-semibold text-white">
                What happens next
              </h2>
              <p className="mt-2">
                We verify email ownership before accepting a confirmed request.
                Wings support then processes the request and contacts you about
                completion. Opening a verification link does not delete an
                account. Sending this form does not immediately delete an
                account.
              </p>
            </section>
            <section>
              <h2 className="text-lg font-semibold text-white">
                What deletion removes
              </h2>
              <p className="mt-2">
                Permanent account deletion removes your Wings sign-in account,
                profile, associated coaching records and uploaded media covered
                by our account-deletion process. This includes your progress and
                meal photos, measurements, workout and nutrition records, and
                user-owned chat media. You will lose access to the account.
              </p>
              <p className="mt-2">
                If you are a trainer, your clients keep their own accounts and
                are disconnected from you. Trainer-owned plans and records are
                removed. Other users may retain copies of content they
                previously received or downloaded.
              </p>
            </section>
            <section>
              <h2 className="text-lg font-semibold text-white">
                Retention and subscriptions
              </h2>
              <p className="mt-2">
                Deleting Wings does not automatically cancel subscriptions
                managed by Apple or another payment provider. Manage those
                subscriptions with the relevant provider.
              </p>
              <p className="mt-2">
                Some information may remain with payment, email, analytics or
                infrastructure providers, in backups, or where retention is
                required for security or legal purposes. The automated deletion
                process does not erase these providers’ records. Support will
                explain any applicable retention when processing your request.
                See our{" "}
                <Link
                  href="/privacy-policy"
                  className="text-cyan-300 underline"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </section>
            <section>
              <h2 className="text-lg font-semibold text-white">
                Delete directly inside Wings
              </h2>
              <p className="mt-2">
                Open{" "}
                <strong className="text-slate-200">
                  Settings → Account data → Delete account
                </strong>
                , enter your password, and confirm. This uses the existing
                in-app permanent deletion process.
              </p>
            </section>
            <section>
              <h2 className="text-lg font-semibold text-white">Need help?</h2>
              <p className="mt-2">
                If you cannot access your email or the form is unavailable,
                contact{" "}
                <a
                  className="text-cyan-300 underline"
                  href="mailto:wings.app@yahoo.com?subject=Wings%20account%20deletion"
                >
                  wings.app@yahoo.com
                </a>
                . We must verify your identity before processing deletion; an
                email address alone is not sufficient.
              </p>
            </section>
          </div>
        </main>
        <Footer />
      </div>
    </Localized>
  );
}
