import type { Metadata } from "next";

export const SITE_URL = "https://www.wingsapp.fit";
export const SITE_NAME = "Wings";
export const SITE_DESCRIPTION =
  "Personal trainer software with AI workout imports and nutrition tools. Manage clients, workout plans, progress, messages and coaching payments with Wings.";

// This allowlist is shared by metadata, the sitemap and AI-readable discovery files.
// Adding a new route does not make account or application pages indexable by default.
export const publicPages = [
  {
    path: "/",
    name: "Wings",
    title: "Personal Trainer Software & AI Coaching Platform | Wings",
    description: SITE_DESCRIPTION,
  },
  {
    path: "/pricing",
    name: "Trainer pricing",
    title: "Personal Trainer Software Pricing & Plans | Wings",
    description:
      "Compare Wings plans. All include supplements. Starter and Pro include Athlete Mode on iOS and Android. Coach up to 5 active clients on Starter or unlimited clients on Pro.",
  },
  {
    path: "/support",
    name: "Wings Support",
    title: "Wings Support",
    description:
      "Get help with Wings accounts, subscriptions, payments, workouts, nutrition, progress tracking and technical issues.",
  },
  {
    path: "/waitlist",
    name: "Wings updates and early access",
    title: "Wings Updates & Early Access Waitlist | Wings",
    description:
      "Join the Wings mailing list for launch news, early-access opportunities and updates about the fitness coaching platform for personal trainers and clients.",
  },
  {
    path: "/privacy-policy",
    name: "Privacy Policy",
    title: "Privacy Policy | Wings",
    description:
      "Learn how Wings collects, uses and protects account, coaching and website data, including your privacy rights and optional website analytics choices.",
  },
  {
    path: "/terms-of-service",
    name: "Terms of Service",
    title: "Terms of Service | Wings",
    description:
      "Read the terms for the Wings coaching app and website, trainer subscriptions, coaching packages, payments, account responsibilities and acceptable use.",
  },
  {
    path: "/cookie-policy",
    name: "Cookie Policy",
    title: "Cookie Policy & Browser Storage | Wings",
    description:
      "Understand Wings website storage: Supabase login sessions, optional consent-based Google Analytics 4, privacy choices and Stripe-hosted payment pages.",
  },
  {
    path: "/delete-account",
    name: "Delete your Wings account",
    title: "Delete Your Wings Account & Request Data Removal | Wings",
    description:
      "Learn how to delete your Wings account in the app or verify your email to send an account-deletion request to Wings support through the website.",
  },
] as const;

export const utilityPages = [
  {
    path: "/login",
    title: "Trainer Login | Wings",
    description:
      "Sign in with your existing Wings trainer account to manage your website subscription and billing.",
  },
  {
    path: "/reset-password",
    title: "Reset Your Password | Wings",
    description:
      "Securely set a new password for your Wings account using your password-reset link.",
  },
  {
    path: "/confirm",
    title: "Confirm Your Email | Wings",
    description:
      "Confirm the email address for your Wings account and return to the mobile app.",
  },
  {
    path: "/trainer/billing",
    title: "Trainer Subscription & Billing | Wings",
    description:
      "Manage your Wings trainer subscription, view billing details and open your payment provider's subscription portal.",
  },
  {
    path: "/trainer/connect/return",
    title: "Stripe Onboarding Complete | Wings",
    description:
      "Return to the Wings app after Stripe onboarding. Your account status is verified separately by the app and backend.",
  },
  {
    path: "/trainer/connect/refresh",
    title: "Restart Stripe Onboarding | Wings",
    description:
      "Return to the Wings app to request a fresh Stripe onboarding link.",
  },
  {
    path: "/billing/success",
    title: "Subscription Updated | Wings",
    description:
      "Return to Wings after subscription checkout or a plan update.",
  },
  {
    path: "/billing/cancel",
    title: "Checkout Canceled | Wings",
    description: "Return to Wings pricing after leaving subscription checkout.",
  },
] as const;

export type PublicPath = (typeof publicPages)[number]["path"];
type PagePath = PublicPath | (typeof utilityPages)[number]["path"];

export const NOINDEX: Metadata["robots"] = {
  index: false,
  follow: false,
  googleBot: { index: false, follow: false },
};

export function canonicalUrl(path: string) {
  return new URL(path, `${SITE_URL}/`).href;
}

export function serializeJsonLd(data: object) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function createPageMetadata(path: PagePath): Metadata {
  const page = [...publicPages, ...utilityPages].find(
    (item) => item.path === path,
  );
  if (!page) throw new Error(`Missing page metadata: ${path}`);
  const indexable = publicPages.some((item) => item.path === path);
  return {
    title: { absolute: page.title },
    description: page.description,
    alternates: { canonical: canonicalUrl(path) },
    robots: indexable
      ? {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        }
      : NOINDEX,
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: SITE_NAME,
      title: page.title,
      description: page.description,
      url: canonicalUrl(path),
      images: [
        {
          url: canonicalUrl("/og-image.png"),
          width: 1200,
          height: 630,
          alt: "Wings personal trainer app: workouts, nutrition and client management",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: [canonicalUrl("/og-image.png")],
    },
  };
}
