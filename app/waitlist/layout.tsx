import { localizedPageMetadata } from "@/lib/i18n/metadata";
import Localized from "@/components/i18n/Localized";
import type { ReactNode } from "react";
import PageStructuredData from "@/components/seo/PageStructuredData";
export async function generateMetadata() {
  return localizedPageMetadata("/waitlist");
}
export default function WaitlistLayout({ children }: { children: ReactNode }) {
  return (
    <Localized>
      <>
        <PageStructuredData path="/waitlist" />
        {children}
      </>
    </Localized>
  );
}
