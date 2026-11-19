import type { Metadata } from "next";
import { StripeConnectRedirectCard } from "@/components/StripeConnectRedirectCard";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata("/trainer/connect/return");

export default function StripeConnectReturnPage() {
  return <StripeConnectRedirectCard variant="return" />;
}
