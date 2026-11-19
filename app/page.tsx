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
import { createPageMetadata } from "@/lib/seo";
import { application, pageStructuredData } from "@/lib/structured-data";
import StructuredData from "@/components/seo/StructuredData";

export const metadata: Metadata = createPageMetadata("/");

export default function Home() {
  const pageData = pageStructuredData("/");
  return (
    <div className="marketing-site">
      <StructuredData
        data={{ ...pageData, "@graph": [application, ...pageData["@graph"]] }}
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
