import { localizedPageMetadata } from "@/lib/i18n/metadata";
import Localized from "@/components/i18n/Localized";
import { StripeConnectRedirectCard } from "@/components/StripeConnectRedirectCard";
export async function generateMetadata() {
  return localizedPageMetadata("/trainer/connect/refresh");
}
export default function StripeConnectRefreshPage() {
  return (
    <Localized>
      <StripeConnectRedirectCard variant="refresh" />
    </Localized>
  );
}
