import { localizedPageMetadata } from "@/lib/i18n/metadata";
import PegasusHome from "@/components/pegasus/PegasusHome";
import AthletePlan from "@/components/pegasus/AthletePlan";
import PricingSection from "@/components/PricingSection";
import FAQ from "@/components/FAQ";
import MarketplacePromo from "@/components/marketplace/MarketplacePromo";
import { marketplaceWebEnabled } from "@/lib/coach-marketplace-server";
import { application, pageStructuredData } from "@/lib/structured-data";
import StructuredData from "@/components/seo/StructuredData";
import "./homepage-v2.css";

export async function generateMetadata() {
  return localizedPageMetadata("/");
}

export default function Home() {
  const pageData = pageStructuredData("/");
  const showMarketplace = marketplaceWebEnabled();
  return (
    <>
      <StructuredData
        data={{
          ...pageData,
          "@graph": [application, ...pageData["@graph"]],
        }}
      />
      <PegasusHome showMarketplace={showMarketplace}>
        {showMarketplace && <MarketplacePromo />}
        <PricingSection>
          <AthletePlan />
        </PricingSection>
        <FAQ />
      </PegasusHome>
    </>
  );
}
