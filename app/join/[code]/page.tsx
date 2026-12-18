import type { Metadata } from "next";
import Link from "next/link";
import { headers } from "next/headers";
import { rpc } from "@/lib/coach-website-server";
import { coachWebsiteThemeVariables, readCoachWebsiteDesign } from "@/lib/coach-website-theme";
import { applicationInviteText, invitationStores } from "@/lib/application-invite-copy";
import { JoinCode } from "./JoinCode";
import styles from "./join.module.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Wings",
  robots: { index: false, follow: false, nocache: true },
  referrer: "no-referrer",
};

type JoinResult = {
  status?: string;
  trainer_name?: string;
  design?: { theme_id?: string; theme_mode?: string };
  locale?: string;
};
const invalidLabels = { expired: "expiredLink", used: "usedLink", revoked: "revokedLink" } as const;

export default async function JoinPage({ params }: { params: Promise<{ code: string }> }) {
  const { code: raw } = await params;
  const code = raw.toUpperCase();
  const validCode = /^[A-Z0-9]{6}$/.test(code);
  const invite: JoinResult | null = validCode
    ? await rpc<JoinResult>("resolve_application_join", { p_code: code }).catch(() => null)
    : null;
  const locale = invite?.locale ?? (await headers()).get("accept-language")?.split(",")[0] ?? "en";
  const t = applicationInviteText(locale);
  const valid = invite?.status === "valid" && !!invite.trainer_name;
  const theme = readCoachWebsiteDesign(invite?.design?.theme_id, invite?.design?.theme_mode);
  const variables = coachWebsiteThemeVariables(theme, { color: "#3de1b5", ink: "#102924" });
  const invalid = invite?.status && Object.hasOwn(invalidLabels, invite.status)
    ? invalidLabels[invite.status as keyof typeof invalidLabels] : "invalid";

  return (
    <main className={styles.page} style={variables} lang={locale.split("-")[0]}>
      <section className={styles.card}>
        <Link href="/" className={styles.brand}>Wings</Link>
        <h1>{valid ? t("invited", { name: invite.trainer_name! }) : t(invalid)}</h1>
        {valid && <>
          <a className={styles.primary} href={"wings://join/" + code}>{t("open")}</a>
          <div className={styles.stores}>
            <a href={invitationStores.ios} rel="noreferrer">App Store</a>
            <a href={invitationStores.android} rel="noreferrer">Google Play</a>
          </div>
          <p>{t("useCode")}</p>
          <JoinCode code={code} label={t("code")} copy={t("copy")} copied={t("copied")} />
        </>}
      </section>
    </main>
  );
}
