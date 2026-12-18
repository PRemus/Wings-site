import { localizedPageMetadata } from "@/lib/i18n/metadata";
import Localized from "@/components/i18n/Localized";
import PricingPageContent from "@/components/PricingPageContent";
import PageStructuredData from "@/components/seo/PageStructuredData";
export async function generateMetadata() {
  return localizedPageMetadata("/pricing");
}
export default function PricingPage() {
  return (
    <Localized>
      <>
        <PageStructuredData path="/pricing" />
        <PricingPageContent />
      </>
    </Localized>
  );
}
