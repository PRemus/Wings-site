import { ImageResponse } from "next/og";
import sharp from "sharp";
import { getCoachSite, privateCoachHeaders } from "@/lib/coach-website-server";
import { coachAccent } from "@/lib/coach-website";
import { publishedCoachImage } from "@/lib/coach-website-social";
import { coachWebsiteThemeVariables } from "@/lib/coach-website-theme";
import { initials } from "@/lib/coach-website-presentation";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const site = await getCoachSite((await params).slug);
  if (!site || !("payload" in site)) return new Response(null, { status: 404, headers: privateCoachHeaders });
  const { branding, design, presentation } = site.payload;
  const theme = coachWebsiteThemeVariables(design, coachAccent(branding.color), presentation);
  const logo = await publishedCoachImage(branding.logo);
  if (logo) {
    const icon = await sharp(logo, { limitInputPixels: 24_000_000 }).resize(64, 64, {
      fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 },
    }).png().toBuffer().catch(() => null);
    if (icon) return new Response(new Uint8Array(icon), { headers: { ...privateCoachHeaders, "Content-Type": "image/png" } });
  }
  return new ImageResponse(<div style={{ width: "100%", height: "100%", display: "flex",
    borderRadius: 13, alignItems: "center", justifyContent: "center", fontSize: 31, fontWeight: 700,
    backgroundColor: theme["--coach-primary"], color: theme["--coach-on-primary"] }}>{initials(branding.name)}</div>,
  { width: 64, height: 64, headers: privateCoachHeaders });
}
