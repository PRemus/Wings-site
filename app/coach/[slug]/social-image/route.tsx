import { ImageResponse } from "next/og";
import { getCoachSite, privateCoachHeaders } from "@/lib/coach-website-server";
import { coachAccent } from "@/lib/coach-website";
import { backdropForSharing, portraitForSharing, sharingBackground } from "@/lib/coach-website-social";
import { coachWebsiteThemeVariables } from "@/lib/coach-website-theme";
import { hexLuminance, initials, readableInk, validHex } from "@/lib/coach-website-presentation";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const short = (value: string, limit: number) => {
  const letters = Array.from(value.trim());
  return letters.length > limit ? letters.slice(0, limit).join("").trimEnd() + "…" : letters.join("");
};

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const site = await getCoachSite((await params).slug);
  if (!site || !("payload" in site)) return new Response(null, { status: 404, headers: privateCoachHeaders });
  const { payload } = site;
  const theme = coachWebsiteThemeVariables(payload.design, coachAccent(payload.branding.color), payload.presentation);
  const background = sharingBackground(payload);
  const [backdrop, portrait] = await Promise.all([backdropForSharing(payload, background), portraitForSharing(payload.branding.photo)]);
  const base = background.kind === "solid" && validHex(background.color) ? background.color : theme["--coach-hero"];
  const accent = theme["--coach-accent"];
  const second = background.kind === "gradient" && background.preset === -1 && validHex(background.to) ? background.to! : accent;
  const first = background.kind === "gradient" && background.preset === -1 && validHex(background.from) ? background.from! : base;
  const wash = background.kind === "solid" ? base : `linear-gradient(125deg, ${first}, ${second})`;
  const ink = readableInk(hexLuminance(theme["--coach-hero"]));
  const mediaEffects = background.kind === "cover" || background.kind === "library" ? background : null;
  const overlay = mediaEffects?.overlay === "dark" ? "#000" : mediaEffects?.overlay === "light" ? "#fff" : accent;
  const name = short(payload.branding.name, 50);
  const headline = short(payload.branding.headline, 100);
  const promise = short(payload.presentation?.promise || payload.about.summary || "", 130);
  const frame = payload.presentation?.layout === "full_bleed" || payload.presentation?.layout === "centered" ? 140 : 32;

  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", position: "relative",
      background: wash, alignItems: "center", justifyContent: "space-between", padding: 66, gap: 48 }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {backdrop && <img src={backdrop} alt="" width={1200} height={630} style={{ position: "absolute", inset: 0 }} />}
      {!!backdrop && mediaEffects?.overlay !== "none" && <div style={{ position: "absolute", inset: 0,
        backgroundColor: overlay, opacity: (mediaEffects?.strength ?? 0) / 100 }} />}
      <div style={{ display: "flex", flexDirection: "column", gap: 20, width: 650, padding: 46, borderRadius: 28,
        backgroundColor: ink === "#ffffff" ? "rgba(0,0,0,.81)" : "rgba(255,255,255,.87)", color: ink }}>
        <div style={{ fontSize: name.length > 32 ? 48 : 65, fontWeight: 700, lineHeight: 1 }}>{name}</div>
        <div style={{ fontSize: 28, fontWeight: 600, lineHeight: 1.22 }}>{headline}</div>
        {promise && <div style={{ fontSize: 21, lineHeight: 1.36 }}>{promise}</div>}
      </div>
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", width: 315, height: 408,
        borderRadius: frame, overflow: "hidden", backgroundColor: accent, fontSize: 100, fontWeight: 650,
        color: readableInk(hexLuminance(accent)) }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {portrait ? <img src={portrait} alt="" width={315} height={408} style={{ objectFit: "cover" }} /> : initials(name)}
      </div>
    </div>,
    { width: 1200, height: 630, headers: privateCoachHeaders },
  );
}
