import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Coaching applications | Wings",
  robots: { index:false,follow:false },
  referrer:"no-referrer",
  openGraph:null,
  twitter:null,
};
export default function Layout({ children }: { children: ReactNode }) { return children; }
