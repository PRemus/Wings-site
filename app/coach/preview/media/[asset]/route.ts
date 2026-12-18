import { cookies } from "next/headers";
import { previewCookie } from "@/lib/coach-website";
import { coachMediaResponse, privateCoachHeaders } from "@/lib/coach-website-server";

export const dynamic = "force-dynamic";

export async function GET(_: Request, { params }: { params: Promise<{ asset: string }> }) {
  const session = (await cookies()).get(previewCookie)?.value;
  if (!session) return new Response(null, { status: 404, headers: privateCoachHeaders });
  return coachMediaResponse((await params).asset, session);
}
