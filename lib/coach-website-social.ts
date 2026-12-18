import "server-only";
import sharp from "sharp";
import { coachMediaResponse } from "./coach-website-server";
import { backgroundAssetUrl, DEFAULT_PHOTO_EFFECTS, type WebsiteBackground } from "./coach-website-presentation";
import { coachAsset, type CoachPageData } from "./coach-website";
import catalog from "./coach-website-backgrounds.json";

async function bytes(response: Response) {
  if (!response.ok || !response.headers.get("content-type")?.startsWith("image/")) return null;
  const length = Number(response.headers.get("content-length") ?? 0);
  if (length > 2_500_000) return null;
  const body = Buffer.from(await response.arrayBuffer());
  return body.length <= 2_500_000 ? body : null;
}

export async function publishedCoachImage(id?: string) {
  if (!id || !coachAsset.test(id)) return null;
  return bytes(await coachMediaResponse(id)).catch(() => null);
}

export function sharingBackground(profile: CoachPageData): WebsiteBackground {
  const background = profile.presentation?.background;
  if (background) return background;
  if (profile.branding.cover) return { kind: "cover", x: 50, y: 50, ...DEFAULT_PHOTO_EFFECTS };
  return { kind: "gradient", preset: 0 };
}

export async function backdropForSharing(profile: CoachPageData, background: WebsiteBackground) {
  const asset = async () => {
    if (background.kind === "cover") return publishedCoachImage(profile.branding.cover);
    if (background.kind !== "library" || !catalog.some(({ id }) => id === background.photo)) return null;
    const url = backgroundAssetUrl(process.env.NEXT_PUBLIC_SUPABASE_URL, background.photo, 1440);
    if (!url) return null;
    return bytes(await fetch(url, { signal: AbortSignal.timeout(5000), cache: "no-store" }));
  };
  try {
    const image = await asset();
    if (!image) return null;
    const resized = sharp(image, { limitInputPixels: 24_000_000 }).resize(1200, 630, { fit: "cover", position: "centre" });
    if ((background.kind === "cover" || background.kind === "library") && background.blur > 0) resized.blur(Math.max(.3, background.blur / 2));
    return "data:image/jpeg;base64," + (await resized.jpeg({ quality: 76 }).toBuffer()).toString("base64");
  } catch {
    return null;
  }
}

export async function portraitForSharing(id?: string) {
  const image = await publishedCoachImage(id);
  if (!image) return null;
  try {
    return "data:image/jpeg;base64," + (await sharp(image, { limitInputPixels: 24_000_000 })
      .resize(350, 430, { fit: "cover", position: "attention" }).jpeg({ quality: 83 }).toBuffer()).toString("base64");
  } catch {
    return null;
  }
}
