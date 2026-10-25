import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProblemSolution from "@/components/ProblemSolution";
import HowItWorks from "@/components/HowItWorks";
import Features from "@/components/Features";
import DemoSection from "@/components/DemoSection";
import LanguageShowcase from "@/components/marketing/LanguageShowcase";
import PricingSection from "@/components/PricingSection";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import { appLinks } from "@/lib/marketing";

const title = "Wings | Coach Smarter. Grow Faster.";
const description =
  "Your coaching business. One powerful app. Manage clients, workouts, nutrition, progress, communication and payments with Wings for iOS and Android.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://www.wingsapp.fit/",
  },
  openGraph: {
    type: "website",
    url: "https://www.wingsapp.fit/",
    title,
    description,
    siteName: "Wings",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Wings coaching platform for personal trainers",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
  },
};

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://www.wingsapp.fit/#organization",
        name: "Wings",
        url: "https://www.wingsapp.fit/",
        logo: "https://www.wingsapp.fit/wings-logo.png",
        email: "wings.app@yahoo.com",
      },
      {
        "@type": "SoftwareApplication",
        name: "Wings – Fly to Your Goals",
        applicationCategory: "HealthApplication",
        operatingSystem: "iOS, Android",
        url: "https://www.wingsapp.fit/",
        description,
        screenshot: "https://www.wingsapp.fit/product/dashboard.webp",
        downloadUrl: [appLinks.ios, appLinks.android],
        publisher: { "@id": "https://www.wingsapp.fit/#organization" },
      },
    ],
  };
  return (
    <div className="marketing-site">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <ProblemSolution />
        <Features />
        <LanguageShowcase />
        <HowItWorks />
        <DemoSection />
        <PricingSection />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
