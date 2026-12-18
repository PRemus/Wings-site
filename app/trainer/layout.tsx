import { localizedPageMetadata } from "@/lib/i18n/metadata";
import type { ReactNode } from "react";
export async function generateMetadata() {
  return localizedPageMetadata("/trainer/billing");
}
export default function TrainerLayout({ children }: { children: ReactNode }) {
  return children;
}
