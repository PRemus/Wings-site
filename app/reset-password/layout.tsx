import { localizedPageMetadata } from "@/lib/i18n/metadata";
import type { ReactNode } from "react";
export async function generateMetadata() {
  return localizedPageMetadata("/reset-password");
}
export default function ResetPasswordLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}
