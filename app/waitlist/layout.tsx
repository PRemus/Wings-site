import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo";
import PageStructuredData from "@/components/seo/PageStructuredData";

export const metadata = createPageMetadata("/waitlist");

export default function WaitlistLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <PageStructuredData path="/waitlist" />
      {children}
    </>
  );
}
