import { coachMediaResponse } from "@/lib/coach-website-server";

export const dynamic = "force-dynamic";

export async function GET(_: Request, { params }: { params: Promise<{ asset: string }> }) {
  return coachMediaResponse((await params).asset);
}
