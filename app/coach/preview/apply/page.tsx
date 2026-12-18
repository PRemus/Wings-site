import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import CoachIntakePage from "@/components/coach/CoachIntakePage";
import { readIntakeForm } from "@/lib/coach-intake-schema";
import { previewCookie } from "@/lib/coach-website";
import { getCoachPreview } from "@/lib/coach-website-server";
import { readCoachWebsiteDesign } from "@/lib/coach-website-theme";

export default async function PreviewApplyPage({ searchParams }: PageProps<"/coach/preview/apply">) {
  const profile = await getCoachPreview((await cookies()).get(previewCookie)?.value);
  const form = readIntakeForm(profile?.intake_form);
  if (!profile || !form) notFound();
  const { lang, theme_id, theme_mode } = await searchParams;
  const design = readCoachWebsiteDesign(theme_id, theme_mode);
  return <CoachIntakePage profile={design ? { ...profile, design } : profile} form={form}
    language={typeof lang === "string" ? lang : undefined} preview />;
}
