import type { Metadata } from "next";
import type { ReactNode } from "react";
import { NOINDEX } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Private coach website preview | Wings", description: null,
  robots: NOINDEX, openGraph: null, twitter: null, referrer: "no-referrer" };

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
