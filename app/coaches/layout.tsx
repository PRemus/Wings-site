import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { marketplaceWebEnabled } from "@/lib/coach-marketplace-server";

export default function MarketplaceLayout({ children }: { children: ReactNode }) {
  if (!marketplaceWebEnabled()) notFound();
  return children;
}
