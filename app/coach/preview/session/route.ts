import { NextResponse, type NextRequest } from "next/server";
import { previewCookie, previewToken } from "@/lib/coach-website";
import { exchangePreviewGrant, privateCoachHeaders } from "@/lib/coach-website-server";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const empty = (status: number) => new NextResponse(null, { status, headers: privateCoachHeaders });
  let origin: URL;
  try { origin = new URL(request.headers.get("origin") ?? ""); }
  catch { return empty(404); }
  // Next may normalize nextUrl to its internal server name behind a hosting proxy.
  const sameHost = origin.host === request.headers.get("host");
  const secure = origin.protocol === "https:";
  if (!sameHost || (!secure && (process.env.NODE_ENV === "production" || origin.protocol !== "http:")) ||
    !request.headers.get("content-type")?.startsWith("application/json")) return empty(404);
  const reader = request.body?.getReader();
  if (!reader) return empty(404);
  let body = "";
  const decoder = new TextDecoder();
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      body += decoder.decode(value, { stream: true });
      if (body.length > 256) { await reader.cancel(); return empty(413); }
    }
    body += decoder.decode();
    const { grant } = JSON.parse(body);
    if (typeof grant !== "string" || !previewToken.test(grant)) return empty(404);
    const session = await exchangePreviewGrant(grant);
    if (!session || !previewToken.test(session)) return empty(404);
    const response = empty(204);
    response.cookies.set(previewCookie, session, { path: "/coach/preview", httpOnly: true, sameSite: "strict",
      secure, maxAge: 600 });
    return response;
  } catch {
    return empty(404);
  }
}
