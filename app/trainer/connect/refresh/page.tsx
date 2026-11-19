import type { Metadata } from "next";
import { StripeConnectRedirectCard } from "@/components/StripeConnectRedirectCard";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata(
  "/trainer/connect/refresh",
);

export default function StripeConnectRefreshPage() {
  return <StripeConnectRedirectCard variant="refresh" />;
}
