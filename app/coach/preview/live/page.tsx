import type { Metadata } from "next";
import CoachLivePreview from "@/components/coach/CoachLivePreview";
import { NOINDEX } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { robots: NOINDEX, openGraph: null, twitter: null };

export default function LivePreviewPage() {
  return <CoachLivePreview />;
}
