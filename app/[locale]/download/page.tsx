import { notFound } from "next/navigation";
import DownloadPage, { generateMetadata as downloadMetadata } from "@/app/download/page";
import { isLocale } from "@/lib/i18n/routing";
import type { DownloadQuery } from "@/lib/download";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<DownloadQuery>;
};
async function validateLocale(params: Props["params"]) {
  if (!isLocale((await params).locale)) notFound();
}
export async function generateMetadata({ params }: Props) {
  await validateLocale(params);
  return downloadMetadata();
}
export default async function LocalizedDownload({ params, searchParams }: Props) {
  await validateLocale(params);
  return <DownloadPage searchParams={searchParams} />;
}
