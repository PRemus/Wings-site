export const dynamic = "force-dynamic";

export function GET() {
  const fingerprints = [...new Set(["32:F7:C7:2A:36:51:B3:3F:21:F4:E1:13:9F:F3:89:D6:D3:07:65:98:0E:3C:FD:09:39:89:02:8D:B7:57:D6:F7", ...(process.env.WINGS_ANDROID_APP_LINK_SHA256 ?? "").split(",")]
    .map((fingerprint) => fingerprint.trim().toUpperCase()).filter(Boolean))];
  if (!fingerprints.length || fingerprints.some((value) => !/^(?:[0-9A-F]{2}:){31}[0-9A-F]{2}$/.test(value))) {
    return new Response(null, { status: 404, headers: { "Cache-Control": "no-store" } });
  }
  return Response.json([{
    relation: ["delegate_permission/common.handle_all_urls"],
    target: {
      namespace: "android_app",
      package_name: "com.wings.flytoyourgoals",
      sha256_cert_fingerprints: fingerprints,
    },
    relation_extensions: {
      "delegate_permission/common.handle_all_urls": {
        dynamic_app_link_components: [
          { "/": "/coaches" },
          { "/": "/join/*" },
          { "/": "/coach/preview", exclude: true },
          { "/": "/coach/*/*", exclude: true },
          { "/": "/coach/*" },
          { "/": "*", exclude: true },
        ],
      },
    },
  }], { headers: { "Cache-Control": "public, max-age=300" } });
}
