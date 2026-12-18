import { localizedPageMetadata } from "@/lib/i18n/metadata";
import type { ReactNode } from "react";
export async function generateMetadata() {
  return localizedPageMetadata("/confirm");
}
export default function ConfirmLayout({ children }: { children: ReactNode }) {
  return children;
}
