import type { Metadata } from "next";
import { headers } from "next/headers";
import Image from "next/image";
import StoreRedirect from "@/components/download/StoreRedirect";
import { requestLanguage } from "@/lib/i18n/server";
import { siteLanguages } from "@/lib/site-language";
import { downloadCopy } from "@/lib/download-copy";
import {
  DOWNLOAD_URL,
  DOWNLOAD_IOS_URL,
  downloadCampaign,
  downloadPlayUrl,
  type DownloadQuery,
} from "@/lib/download";
import styles from "./download.module.css";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await requestLanguage();
  const title = {
    ro: "Descarcă Wings", en: "Download Wings", it: "Scarica Wings",
    de: "Wings herunterladen", fr: "Télécharger Wings", es: "Descargar Wings",
  }[locale];
  const description = downloadCopy[locale].subtitle;
  const localized = (await headers()).get("x-wings-localized") === "1";
  const canonical = localized
    ? `https://www.wingsapp.fit/${locale}/download`
    : DOWNLOAD_URL;
  return {
    title: { absolute: `${title} | Wings` },
    description,
    referrer: "no-referrer",
    robots: { index: true, follow: true },
    alternates: {
      canonical,
      languages: Object.fromEntries([
        ...siteLanguages.map((language) => [language, `https://www.wingsapp.fit/${language}/download`]),
        ["x-default", DOWNLOAD_URL],
      ]),
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "Wings",
      type: "website",
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Wings" }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
  };
}

export default async function DownloadPage({ searchParams }: {
  searchParams: Promise<DownloadQuery>;
}) {
  const [locale, query] = await Promise.all([requestLanguage(), searchParams]);
  const copy = downloadCopy[locale];
  const campaign = downloadCampaign(query).toString();
  const androidUrl = downloadPlayUrl(query);
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <a href={`/${locale}`} className={styles.brand} aria-label="Wings">
          <Image src="/wings-logo.png" alt="" width={64} height={36} priority />
          <span>Wings<span className={styles.dot}>.</span></span>
        </a>
        <nav className={styles.languages} aria-label={copy.language}>
          {siteLanguages.map((language) => (
            <a key={language} href={`/${language}/download${campaign ? `?${campaign}` : ""}`}
              aria-current={language === locale ? "page" : undefined}
              lang={language} hrefLang={language}>
              {language.toUpperCase()}
            </a>
          ))}
        </nav>
      </header>
      <main className={styles.main}>
        <Image src="/wings-logo.png" alt="" width={128} height={72} priority className={styles.logo} />
        <h1>Wings</h1>
        <p className={styles.subtitle}>{copy.subtitle}</p>
        <div className={styles.stores}>
          <a href={DOWNLOAD_IOS_URL} aria-label={copy.ios} className={styles.store}>
            <Image src="/download/app-store.svg" alt="App Store" width={180} height={60} unoptimized />
          </a>
          <a href={androidUrl} aria-label={copy.android} className={styles.store}>
            <Image src="/download/google-play.png" alt="Google Play" width={216} height={84} unoptimized />
          </a>
        </div>
        <p className={styles.fallback}>{copy.fallback}</p>
        <figure className={styles.qr}>
          <Image src="/download/qr.png" alt={`QR: ${DOWNLOAD_URL}`} width={184} height={184} unoptimized />
          <figcaption>{copy.scan}</figcaption>
          <a href={DOWNLOAD_URL}>wingsapp.fit/download</a>
        </figure>
      </main>
      <footer className={styles.footer}>
        <a href={`/${locale}/privacy-policy`}>{copy.privacy}</a>
        <span aria-hidden="true">·</span>
        <a href={`/${locale}/support`}>{copy.support}</a>
      </footer>
      <StoreRedirect androidUrl={androidUrl} />
    </div>
  );
}
