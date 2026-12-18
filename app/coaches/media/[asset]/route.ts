import sharp from "sharp";
import { coachAsset } from "@/lib/coach-website";
import { coachMediaResponse, privateCoachHeaders } from "@/lib/coach-website-server";
import { marketAssetAvailable, marketplaceWebEnabled } from "@/lib/coach-marketplace-server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request, { params }: { params: Promise<{ asset: string }> }) {
  const { asset } = await params;
  const empty = (status: number) => new Response(null, { status, headers: privateCoachHeaders });
  if (!marketplaceWebEnabled() || !coachAsset.test(asset)) return empty(404);
  const size = new URL(request.url).searchParams.get("size");
  if (size !== "cover" && size !== "portrait") return empty(400);
  try {
    if (!await marketAssetAvailable(asset)) return empty(404);
    const original = await coachMediaResponse(asset);
    if (!original.ok) return empty(original.status);
    const content = await original.arrayBuffer();
    if (!content.byteLength || content.byteLength > 2 * 1024 * 1024) return empty(404);
    const width = size === "cover" ? 704 : 160;
    const height = size === "cover" ? 360 : 160;
    const image = await sharp(new Uint8Array(content), { limitInputPixels: 16_000_000 }).autoOrient()
      .resize(width, height, { fit: "cover", position: "attention" }).webp({ quality: 72 }).toBuffer();
    return new Response(new Uint8Array(image), { headers: { ...privateCoachHeaders,
      "Content-Type": "image/webp", "Content-Security-Policy": "sandbox" } });
  } catch {
    return empty(503);
  }
}
