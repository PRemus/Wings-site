import assert from "node:assert/strict";
import { test } from "node:test";
import { coachMarketingParams,coachTrafficSource } from "../lib/coach-analytics.ts";
import { parseCookieChoice } from "../lib/cookie-consent.ts";

test("the coach analytics decision is separate from historical GA and marketing choices",() => {
  const now=Date.now();
  const choice={version:2,analytics:true,marketing:true,language:"ro",updatedAt:now};
  assert.equal(parseCookieChoice(JSON.stringify(choice),now)?.coachAnalytics,undefined);
  assert.equal(parseCookieChoice(JSON.stringify({...choice,coachAnalytics:false}),now)?.coachAnalytics,false);
  assert.equal(parseCookieChoice(JSON.stringify({...choice,coachAnalytics:true}),now)?.coachAnalytics,true);
});

test("slug aliases retain valid campaign data and drop freeform or personal URL fields",() => {
  const code="w-"+"a".repeat(32);
  assert.equal(coachMarketingParams({from:"marketplace",utm_source:"Instagram",utm_medium:"social",utm_campaign:code,
    utm_content:"ignored",token:"private",ref:"url"}).toString(),"from=marketplace&utm_source=instagram&utm_medium=social&utm_campaign="+code);
  assert.equal(coachMarketingParams({utm_campaign:"private token",utm_source:"person@example.com",utm_medium:"password"}).size,0);
});

test("referrers are reduced to traffic categories and unknown traffic stays unknown",() => {
  const origin="https://www.wingsapp.fit";
  const classify=(input:string,ref:string)=>coachTrafficSource(new URLSearchParams(input),ref,origin);
  for (const [url,source] of [["https://l.instagram.com/path?token=example","instagram"],["https://www.google.co.uk/result","google_search"],
    ["https://youtu.be/id","youtube"],["https://wa.me/example","whatsapp"],["https://unknown.example/instagram.com","referral"]]) {
    assert.equal(classify("",url),source);
  }
  assert.equal(classify("",""),"direct");
  assert.equal(classify("","https://www.wingsapp.fit/coaches"),"unknown");
  assert.equal(classify("utm_source=some_name",""),"other");
  assert.equal(classify("utm_source=tiktok","https://www.google.com"),"tiktok");
});
