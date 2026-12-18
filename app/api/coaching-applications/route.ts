import { NextRequest, NextResponse } from "next/server";
import { privateCoachHeaders } from "@/lib/coach-website-server";

export const dynamic = "force-dynamic";
const cookie = "wings_coaching_status";
const statuses = new Set(["status","withdraw","delete"]);
const token = /^[a-f0-9]{64}$/;
const actions = new Set(["submit","verify","status","inspect_claim","withdraw","delete","recover","event"]);
function respond(data: unknown, status = 200) {
  return NextResponse.json(data,{ status,headers: privateCoachHeaders });
}

export async function POST(request: NextRequest) {
  let origin:URL;
  try { origin=new URL(request.headers.get("origin") ?? ""); }
  catch { return respond({ error: "coach_request_forbidden" },403); }
  const localHosts=["127.0.0.1","localhost","[::1]"];
  const loopback=process.env.NODE_ENV!=="production" && localHosts.includes(origin.hostname) &&
    origin.protocol==="http:";
  // Next's development request URL can use localhost for a 127.0.0.1 request.
  // Require the browser's host to match the actual request, and HTTPS outside development.
  const serverHost=request.headers.get("host");
  const equivalentLoopback=loopback && localHosts.includes(request.nextUrl.hostname) && origin.port===request.nextUrl.port;
  if ((!loopback && origin.protocol!=="https:") ||
    (origin.host!==serverHost && origin.origin!==request.nextUrl.origin && !equivalentLoopback)) return respond({ error: "coach_request_forbidden" },403);
  if (request.headers.get("sec-fetch-site") === "cross-site" || !request.headers.get("content-type")?.startsWith("application/json")) return respond({ error: "coach_request_forbidden" },403);
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/+$/,"");
  const bridge = process.env.COACH_APPLICATION_WEB_KEY;
  const apiKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (process.env.COACH_APPLICATIONS_ENABLED !== "true" || !apiKey || !base || !bridge || bridge.length<32) return respond({ error: "coach_request_unavailable" },503);
  const reader = request.body?.getReader();
  if (!reader) return respond({ error: "coach_request_invalid" },400);
  let input = "", size = 0;
  const decoder = new TextDecoder();
  try {
    while (true) {
      const chunk = await reader.read();
      if (chunk.done) break;
      size += chunk.value.length;
      if (size > 12000) {
        await reader.cancel();
        return respond({ error: "coach_request_invalid" },413);
      }
      input += decoder.decode(chunk.value,{ stream: true });
    }
    const body = JSON.parse(input + decoder.decode());
    if (!body || Array.isArray(body) || !actions.has(body.action)) return respond({ error: "coach_request_invalid" },400);
    if (request.headers.get("sec-gpc") === "1" || request.headers.get("dnt") === "1" ||
      request.cookies.get("wings_internal_traffic")?.value === "1") delete body.analyticsVisitor;
    const supplied = typeof body.token === "string" && token.test(body.token) ? body.token : undefined;
    const cookieToken = request.cookies.get(cookie)?.value;
    // Mutations require an explicit action in this same-origin page. The cookie is inaccessible to page JavaScript.
    const transportToken = supplied ?? (statuses.has(body.action) && cookieToken && token.test(cookieToken) ? cookieToken : undefined);
    const upstream = await fetch(base + "/functions/v1/coach-applications",{
      method:"POST", cache:"no-store", signal:AbortSignal.timeout(9000),
      headers: { apikey:apiKey,"Content-Type":"application/json","x-wings-lead-web":bridge,
        "x-wings-lead-origin":request.headers.get("x-vercel-forwarded-for")?.split(",")[0].trim() ?? "web" },
      body:JSON.stringify({ ...body,token:transportToken }),
    });
    const data = await upstream.json();
    if (!upstream.ok) return respond({ error: typeof data?.error === "string" && data.error.startsWith("coach_request_") ? data.error : "coach_request_unavailable" },upstream.status);
    const { session = null, ...safe } = data && typeof data === "object" ? data : {};
    const statusToken = typeof session === "string" && token.test(session) ? session : body.action === "status" ? supplied : undefined;
    const response = respond(typeof data === "boolean" ? data : safe);
    if (statusToken || body.action === "delete") response.cookies.set(cookie,statusToken ?? "",{
      httpOnly:true, secure:origin.protocol === "https:", sameSite:"strict", path:"/api/coaching-applications",
      maxAge:statusToken ? 60*60*24*30 : 0,
    });
    return response;
  } catch (error) {
    return respond({ error: error instanceof SyntaxError ? "coach_request_invalid" : "coach_request_unavailable" },error instanceof SyntaxError ? 400 : 503);
  }
}
