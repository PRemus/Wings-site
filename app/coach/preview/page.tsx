import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import CoachWebsite from "@/components/coach/CoachWebsite";
import { previewCookie } from "@/lib/coach-website";
import { getCoachPreview } from "@/lib/coach-website-server";
import { readCoachWebsiteDesign } from "@/lib/coach-website-theme";

export default async function PreviewPage({ searchParams }: PageProps<"/coach/preview">) {
  const session = (await cookies()).get(previewCookie)?.value;
  const profile = await getCoachPreview(session);
  if (!profile) notFound();
  const { theme_id, theme_mode } = await searchParams;
  const design = readCoachWebsiteDesign(theme_id, theme_mode);
  return <CoachWebsite profile={design ? { ...profile, design } : profile} preview previewThemeOverride={!!design} />;
}
