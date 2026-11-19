import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata("/trainer/billing");

export default function TrainerLayout({ children }: { children: ReactNode }) {
  return children;
}
