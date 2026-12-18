import "server-only";
import { rpc } from "./coach-website-server";
import { coachSlug,displayCoachPrice,type CoachLocale } from "./coach-website";
import { coachLabels } from "./coach-website-copy";
import { leadLocales } from "./coaching-request-copy";

export type PublicLeadPackage = { key: string; name: string; period?: string; priceAmount?: number; currency?: string };
export type ApplicationOptions = { name: string; slug: string; introduction: string; responseTime: string; packages: PublicLeadPackage[] };
type Choice = { id:string; name:string };
export type ApplicationChoices = { countries:Choice[]; languages:Choice[]; packages:Choice[] };

const regionCodes="AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW".split(" ");

export function applicationChoices(options:ApplicationOptions,locale:CoachLocale):ApplicationChoices {
  const regionNames=new Intl.DisplayNames([locale],{type:"region"});
  const languageNames=new Intl.DisplayNames([locale],{type:"language"});
  const t=coachLabels(locale);
  return {
    countries:regionCodes.map((id)=>({id,name:regionNames.of(id)??id})).sort((a,b)=>a.name.localeCompare(b.name,locale)),
    languages:leadLocales.map((id)=>({id,name:languageNames.of(id)??id})),
    packages:options.packages.map((pkg)=>({id:pkg.key,name:[
      pkg.name,displayCoachPrice({...pkg,services:[]},locale),pkg.period&&t(pkg.period),
    ].filter(Boolean).join(" · ")})),
  };
}

export async function webApplicationOptions(slug: string) {
  if (process.env.COACH_APPLICATIONS_ENABLED !== "true" || !coachSlug.test(slug)) return null;
  try { return await rpc<ApplicationOptions | null>("get_coach_application_options", { p_slug: slug, p_platform: "web" }); }
  catch { return null; }
}
