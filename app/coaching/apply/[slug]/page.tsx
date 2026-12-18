import Link from "next/link";
import { notFound } from "next/navigation";
import { getCoachSite } from "@/lib/coach-website-server";
import { applicationChoices, webApplicationOptions } from "@/lib/coaching-request-server";
import { leadCopy } from "@/lib/coaching-request-copy";
import ApplicationForm from "@/components/coach/ApplicationForm";
import { CoachPrivacyButton } from "@/components/coach/CoachAnalytics";
import styles from "@/components/coach/coaching-application.module.css";

export const dynamic = "force-dynamic";
type Params = { params: Promise<{slug:string}>; searchParams: Promise<Record<string,string | string[] | undefined>> };
export default async function ApplyPage({ params,searchParams }: Params) {
  const { slug } = await params;
  const query = await searchParams;
  const first = (value: string | string[] | undefined) => typeof value === "string" ? value.slice(0,90) : undefined;
  const [site, options] = await Promise.all([getCoachSite(slug),webApplicationOptions(slug)]);
  if (!site || "redirect" in site) notFound();
  const locale = site.payload.locale;
  const t = leadCopy(locale);
  return <main className={styles.page} lang={locale}>
    <div className={styles.shell}>
      <Link className={styles.back} href={"/coach/" + slug}>&larr; {site.payload.branding.name}</Link>
      <header className={styles.hero}><h1>{t("apply")}</h1>{options?.introduction && <p>{options.introduction}</p>}</header>
      {options ? <ApplicationForm options={options} choices={applicationChoices(options,locale)}
        locale={locale} initialPackage={first(query.package)}
        source={first(query.from) === "marketplace" ? "web_marketplace" : "coach_website"} />
        : <p role="status" className={styles.panel}>{t("unavailable")}</p>}
      <CoachPrivacyButton locale={locale} className={styles.secondary} />
    </div>
  </main>;
}
