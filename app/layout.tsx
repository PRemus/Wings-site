import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import Script from "next/script";
import { Suspense } from "react";
import StructuredData from "@/components/seo/StructuredData";
import CookieConsent from "@/components/analytics/CookieConsent";
import { GA_MEASUREMENT_ID } from "@/lib/analytics-config";
import { coachAnalyticsEnabled } from "@/lib/coach-analytics";
import { META_PIXEL_ID } from "@/lib/meta-config";
import { organization } from "@/lib/structured-data";
import { NOINDEX, SITE_URL } from "@/lib/seo";
import "./globals.css";
import "./marketing.css";
import "./analytics.css";
import "./i18n.css";
import LocaleProvider from "@/components/i18n/LocaleProvider";
import UtilityLanguage from "@/components/i18n/UtilityLanguage";
import { getDictionary, requestLanguage, requestPath } from "@/lib/i18n/server";
import { DOM_PATCH_SCRIPT } from "@/lib/dom-patch";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Wings | Coaching Platform for Personal Trainers",
  description:
    "Manage clients, create workouts and nutrition plans, schedule sessions, chat, and track progress from one all-in-one coaching app.",
  keywords: [
    "personal trainer app",
    "fitness coaching",
    "trainer client platform",
    "workout tracking",
    "wings fitness app",
  ],
  authors: [{ name: "Wings" }],
  creator: "Wings",
  publisher: "Wings",
  metadataBase: new URL(SITE_URL),
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
      : undefined,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    title: "Wings | Coaching Platform for Personal Trainers",
    description:
      "The all-in-one coaching platform for personal trainers and their clients.",
    siteName: "Wings",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Wings — Fitness Coaching Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Wings | Coaching Platform for Personal Trainers",
    description:
      "Manage clients, workouts, nutrition, scheduling, chat, and progress from one app.",
    images: ["/og-image.png"],
  },
  robots: NOINDEX,
};

export const viewport: Viewport = {
  themeColor: "#0F172A",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await requestLanguage();
  const path = await requestPath();
  const downloadPage = path === "/download";
  const dictionary = downloadPage ? {} : await getDictionary(locale, path);
  const coachPreview = path.startsWith("/coach/preview");
  return (
    <html lang={locale} className={`${geist.variable} h-full`}>
      <head>
        <Script
          id="wings-dom-patch"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: DOM_PATCH_SCRIPT }}
        />
      </head>
      <body className="min-h-full antialiased">
        <LocaleProvider locale={locale} dictionary={dictionary}>
          {!path.startsWith("/coach/") && !path.startsWith("/coaching/apply/") && <UtilityLanguage />}
          <StructuredData
            data={{
              "@context": "https://schema.org",
              "@graph": [
                organization,
                {
                  "@type": "WebSite",
                  "@id": `${SITE_URL}/#website`,
                  name: "Wings",
                  url: `${SITE_URL}/`,
                  inLanguage: "en",
                  publisher: { "@id": organization["@id"] },
                },
              ],
            }}
          />
          {children}
          {!downloadPage && !coachPreview && (GA_MEASUREMENT_ID || META_PIXEL_ID || coachAnalyticsEnabled) && (
            <Suspense fallback={null}>
              <CookieConsent
                measurementId={GA_MEASUREMENT_ID}
                pixelId={META_PIXEL_ID}
              />
            </Suspense>
          )}
        </LocaleProvider>
      </body>
    </html>
  );
}
