import { localizedPageMetadata } from "@/lib/i18n/metadata";
import Localized from "@/components/i18n/Localized";
import { StripeConnectRedirectCard } from "@/components/StripeConnectRedirectCard";
export async function generateMetadata() {
  return localizedPageMetadata("/trainer/connect/return");
}
export default function StripeConnectReturnPage() {
  return (
    <Localized>
      <StripeConnectRedirectCard variant="return" />
    </Localized>
  );
}
