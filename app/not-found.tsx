import Localized from "@/components/i18n/Localized";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import { NOINDEX } from "@/lib/seo";
export const metadata: Metadata = {
  title: "Page Not Found | Wings",
  description:
    "This Wings page could not be found. Explore the coaching platform or contact Wings support.",
  robots: NOINDEX,
};
export default function NotFound() {
  return (
    <Localized>
      <div className="min-h-screen">
        <main className="mx-auto max-w-3xl px-6 py-24 text-center">
          <Link href="/" aria-label="Wings home">
            <Image
              src="/wings-logo.png"
              alt="Wings"
              width={80}
              height={45}
              className="mx-auto h-auto"
            />
          </Link>
          <p className="mt-8 text-sm font-semibold text-teal-300">404</p>
          <h1 className="mt-4 text-4xl font-semibold text-white">
            Page not found
          </h1>
          <p className="mt-5 leading-7 text-slate-400">
            This page may have moved, or the link may be incorrect.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-6">
            <Link
              href="/"
              className="text-teal-300 underline underline-offset-4"
            >
              Explore Wings
            </Link>
            <Link
              href="/support"
              className="text-teal-300 underline underline-offset-4"
            >
              Contact support
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    </Localized>
  );
}
