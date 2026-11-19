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
import AIShowcase from "@/components/marketing/AIShowcase";
import ClientExperience from "@/components/marketing/ClientExperience";
import Testimonials from "@/components/marketing/Testimonials";
import { createPageMetadata } from "@/lib/seo";
import { application, pageStructuredData } from "@/lib/structured-data";
import StructuredData from "@/components/seo/StructuredData";
import "./homepage-v2.css";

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
        <AIShowcase />
        <Features />
        <ClientExperience />
        <LanguageShowcase />
        <HowItWorks />
        <DemoSection />
        <Testimonials />
        <PricingSection />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
