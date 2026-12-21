import { appLinks } from "./marketing.ts";
import { freeTrainerPlan, trainerPlans } from "./plans.ts";
import {
  canonicalUrl,
  publicPages,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  type PublicPath,
} from "./seo.ts";

export const organization = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  legalName: "POENAR REMUS PERSOANĂ FIZICĂ AUTORIZATĂ",
  url: `${SITE_URL}/`,
  logo: canonicalUrl("/wings-logo.png"),
  email: "wings.app@yahoo.com",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    email: "wings.app@yahoo.com",
    url: canonicalUrl("/support"),
  },
};

export const application = {
  "@type": "SoftwareApplication",
  "@id": `${SITE_URL}/#app`,
  name: "Wings – Fly to Your Goals",
  applicationCategory: "HealthApplication",
  operatingSystem: "iOS, Android",
  url: `${SITE_URL}/`,
  description: SITE_DESCRIPTION,
  screenshot: canonicalUrl("/product/dashboard.webp"),
  downloadUrl: [appLinks.ios, appLinks.android],
  sameAs: [appLinks.ios, appLinks.android],
  featureList: [
    "Personal training client management",
    "Workout plans and reusable templates",
    "AI workout plan import from PDF or text with trainer review",
    "AI meal creation from photographs or text descriptions",
    "AI food photo nutrition estimates with review and adjustment",
    "Nutrition plans and calorie and macro targets",
    "Supplements",
    "Client progress, measurements and check-ins",
    "Trainer-client and group messaging",
    "Coaching packages and payments",
    "Apple Watch workout companion for iPhone",
  ],
  publisher: { "@id": organization["@id"] },
  offers: [
    {
      "@type": "Offer",
      name: freeTrainerPlan.name,
      url: canonicalUrl("/#download"),
      price: freeTrainerPlan.price,
      priceCurrency: "EUR",
      description: `${freeTrainerPlan.limit}; free in the Wings app. Monthly AI imports are included.`,
    },
    ...trainerPlans.map((plan) => ({
      "@type": "Offer",
      name: plan.name,
      url: canonicalUrl("/pricing"),
      price: plan.price,
      priceCurrency: "EUR",
      description: plan.key === "pro"
        ? "Unlimited active clients and Supplements with a monthly web subscription."
        : `${plan.limit}; monthly website early bird subscription.`,
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: plan.price,
        priceCurrency: "EUR",
        billingDuration: "P1M",
      },
    })),
  ],
};

export function breadcrumbData(path: PublicPath) {
  const page = publicPages.find((item) => item.path === path)!;
  return {
    "@type": "BreadcrumbList",
    "@id": `${canonicalUrl(path)}#breadcrumbs`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: SITE_NAME,
        item: `${SITE_URL}/`,
      },
      ...(path === "/"
        ? []
        : [
            {
              "@type": "ListItem",
              position: 2,
              name: page.name,
              item: canonicalUrl(path),
            },
          ]),
    ],
  };
}

export function pageStructuredData(path: PublicPath) {
  const page = publicPages.find((item) => item.path === path)!;
  return {
    "@context": "https://schema.org",
    "@graph": [
      ...(path === "/" ? [] : [breadcrumbData(path)]),
      {
        "@type": "WebPage",
        "@id": `${canonicalUrl(path)}#webpage`,
        url: canonicalUrl(path),
        name: page.title,
        description: page.description,
        inLanguage: "en",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": application["@id"] },
      },
    ],
  };
}
