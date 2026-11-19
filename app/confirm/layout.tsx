import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata("/confirm");

export default function ConfirmLayout({ children }: { children: ReactNode }) {
  return children;
}
