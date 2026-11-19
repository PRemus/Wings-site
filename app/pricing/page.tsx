import type { Metadata } from "next";
import PricingPageContent from "@/components/PricingPageContent";
import { createPageMetadata } from "@/lib/seo";
import PageStructuredData from "@/components/seo/PageStructuredData";

export const metadata: Metadata = createPageMetadata("/pricing");

export default function PricingPage() {
  return (
    <>
      <PageStructuredData path="/pricing" />
      <PricingPageContent />
    </>
  );
}
