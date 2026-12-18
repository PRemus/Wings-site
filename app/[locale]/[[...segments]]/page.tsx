import { notFound } from "next/navigation";
import { isLocale, localeRoutes } from "@/lib/i18n/routing";
import { localizedPageMetadata } from "@/lib/i18n/metadata";
import Home from "@/app/page";
import Pricing from "@/app/pricing/page";
import Support from "@/app/support/page";
import Privacy from "@/app/privacy-policy/page";
import Terms from "@/app/terms-of-service/page";
import Cookies from "@/app/cookie-policy/page";
import Waitlist from "@/app/waitlist/page";
import DeleteAccount from "@/app/delete-account/page";
import Login from "@/app/login/page";
import ResetPassword from "@/app/reset-password/page";
import Confirm from "@/app/confirm/page";
import TrainerBilling from "@/app/trainer/billing/page";
import BillingSuccess from "@/app/billing/success/page";
import BillingCancel from "@/app/billing/cancel/page";
import ConnectReturn from "@/app/trainer/connect/return/page";
import ConnectRefresh from "@/app/trainer/connect/refresh/page";
import PageStructuredData from "@/components/seo/PageStructuredData";

type Props = {
  params: Promise<{ locale: string; segments?: string[] }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};
async function route(params: Props["params"]) {
  const { locale, segments = [] } = await params;
  const path = "/" + segments.join("/");
  if (
    !isLocale(locale) ||
    !localeRoutes.includes(path as (typeof localeRoutes)[number])
  )
    notFound();
  return path as (typeof localeRoutes)[number];
}
export async function generateMetadata({ params }: Props) {
  return localizedPageMetadata(await route(params));
}
export default async function LocalizedPage({ params, searchParams }: Props) {
  const path = await route(params);
  switch (path) {
    case "/":
      return <Home />;
    case "/pricing":
      return <Pricing />;
    case "/support":
      return <Support />;
    case "/privacy-policy":
      return <Privacy />;
    case "/terms-of-service":
      return <Terms />;
    case "/cookie-policy":
      return <Cookies />;
    case "/waitlist":
      return (
        <>
          <PageStructuredData path="/waitlist" />
          <Waitlist />
        </>
      );
    case "/delete-account":
      return <DeleteAccount />;
    case "/login":
      return <Login />;
    case "/reset-password":
      return <ResetPassword />;
    case "/confirm":
      return <Confirm />;
    case "/trainer/billing":
      return <TrainerBilling />;
    case "/billing/success":
      return <BillingSuccess searchParams={searchParams} />;
    case "/billing/cancel":
      return <BillingCancel />;
    case "/trainer/connect/return":
      return <ConnectReturn />;
    case "/trainer/connect/refresh":
      return <ConnectRefresh />;
  }
}
