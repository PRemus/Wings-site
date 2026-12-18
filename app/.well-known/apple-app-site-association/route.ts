export function GET() {
  return Response.json({
    applinks: {
      details: [{
        appIDs: ["JYF4FLA769.com.wings.flytoyourgoals"],
        components: [
          { "/": "/coaches" },
          { "/": "/join/*" },
          { "/": "/coach/preview", exclude: true },
          { "/": "/coach/*/*", exclude: true },
          { "/": "/coach/*" },
        ],
      }],
    },
  }, { headers: { "Cache-Control": "public, max-age=300" } });
}
