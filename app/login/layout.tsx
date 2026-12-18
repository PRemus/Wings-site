import { localizedPageMetadata } from "@/lib/i18n/metadata";
import type { ReactNode } from "react";
export async function generateMetadata() {
  return localizedPageMetadata("/login");
}
export default function LoginLayout({ children }: { children: ReactNode }) {
  return children;
}
