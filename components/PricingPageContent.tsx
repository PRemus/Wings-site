"use client";

import Localized from "@/components/i18n/Localized";
import LanguageSwitcher from "@/components/i18n/LanguageSwitcher";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  Check,
  LoaderCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  CheckoutButton,
  ManageSubscriptionButton,
} from "@/components/BillingActions";
import { useLocale } from "@/components/i18n/LocaleProvider";
import Footer from "@/components/Footer";
import { getWingsSupabase } from "@/lib/supabase-wings";
import {
  NOT_TRAINER_MESSAGE,
  getAuthenticatedTrainer,
} from "@/lib/trainer-auth";
import {
  freeTrainerPlan,
  trainerPlans as plans,
  WEB_DISCOUNT_PERCENT,
  type PlanKey,
} from "@/lib/plans";
import PricingFeatures from "@/components/marketing/PricingFeatures";
type TrainerAccess = {
  trainer_id: string;
  plan_key: PlanKey | "free";
  status: string;
  active_client_count: number;
};
function PlanButton({
  access,
  planKey,
  featured,
  currentPlan,
  loadingPlan,
  blocked,
}: {
  access: TrainerAccess | null;
  planKey: PlanKey;
  featured: boolean;
  currentPlan: PlanKey | null;
  loadingPlan: boolean;
  blocked: boolean;
}) {
  const { locale } = useLocale();
  if (planKey === "starter" && access?.plan_key === "free" && access.active_client_count > 5) {
    return <p role="status" className="mt-auto text-sm leading-6 text-amber-100">
      {locale === "ro"
        ? `Starter permite cel mult 5 clienți activi. Ai ${access.active_client_count}. Alege Pro sau arhivează clienți din Abonament în aplicație. Starter devine disponibil când rămân cel mult 5 activi.`
        : `Starter allows up to 5 active clients. You have ${access.active_client_count}. Choose Pro or archive clients under Subscription in the app. Starter becomes available when you have 5 or fewer.`}
    </p>;
  }
  if (loadingPlan) {
    return (
      <Localized>
        <button
          type="button"
          disabled
          className="mt-auto flex h-12 w-full items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-5 text-sm font-semibold text-slate-500"
        >
          <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
          Checking your plan...
        </button>
      </Localized>
    );
  }
  if (blocked) {
    return (
      <Localized>
        <button
          type="button"
          disabled
          className="mt-auto flex h-12 w-full items-center justify-center rounded-lg border border-white/10 bg-white/[0.025] px-5 text-sm font-semibold text-slate-600"
        >
          Trainer account required
        </button>
      </Localized>
    );
  }
  if (currentPlan === planKey) {
    return (
      <Localized>
        <button
          type="button"
          disabled
          className="mt-auto flex h-12 w-full items-center justify-center gap-2 rounded-lg border border-emerald-400/30 bg-emerald-400/10 px-5 text-sm font-semibold text-emerald-300"
        >
          <Check className="h-4 w-4" aria-hidden="true" />
          Current plan
        </button>
      </Localized>
    );
  }
  if (currentPlan === "pro" && planKey === "starter") {
    return (
      <Localized>
        <button
          type="button"
          disabled
          className="mt-auto flex h-12 w-full items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.025] px-5 text-sm font-semibold text-slate-600"
        >
          <ArrowDown className="h-4 w-4" aria-hidden="true" />
          Available through billing portal
        </button>
      </Localized>
    );
  }
  return (
    <Localized>
      <CheckoutButton
        planKey={planKey}
        featured={featured}
        label={
          currentPlan === "starter" ? "Upgrade to Pro" : "Start free trial"
        }
        loadingLabel={
          currentPlan === "starter"
            ? "Upgrading plan..."
            : "Opening checkout..."
        }
      />
    </Localized>
  );
}
export default function PricingPageContent() {
  const [access, setAccess] = useState<TrainerAccess | null>(null);
  const currentPlan = access && access.plan_key !== "free" ? access.plan_key : null;
  const subscriptionStatus = access?.status;
  const [loadingPlan, setLoadingPlan] = useState(true);
  const [accountError, setAccountError] = useState("");
  useEffect(() => {
    let active = true;
    async function loadCurrentPlan() {
      try {
        const trainer = await getAuthenticatedTrainer();
        if (!trainer) return;
        const { data, error } = await getWingsSupabase().rpc("get_my_trainer_subscription_access");
        const current = data?.[0] as TrainerAccess | undefined;
        if (error || current?.trainer_id !== trainer.user.id || !Number.isSafeInteger(current.active_client_count)) {
          throw new Error("We could not load your current subscription.");
        }
        if (active) setAccess(current);
      } catch (caught) {
        if (!active) return;
        setAccountError(
          caught instanceof Error && caught.message === NOT_TRAINER_MESSAGE
            ? NOT_TRAINER_MESSAGE
            : "We could not load your current subscription.",
        );
      } finally {
        if (active) setLoadingPlan(false);
      }
    }
    void loadCurrentPlan();
    window.addEventListener("focus", loadCurrentPlan);
    return () => {
      active = false;
      window.removeEventListener("focus", loadCurrentPlan);
    };
  }, []);
  const hasSubscription = currentPlan !== null;
  return (
    <Localized>
      <div className="min-h-screen">
        <main className="relative overflow-hidden px-4 pb-24 pt-10 sm:px-6 lg:px-8">
          <div className="relative z-10 mx-auto max-w-6xl">
            <div className="flex items-center justify-between gap-4">
              <Link href="/" className="flex items-center gap-3">
                <Image
                  src="/wings-logo.png"
                  alt="Wings"
                  width={46}
                  height={32}
                  className="h-auto object-contain"
                  priority
                />
                <span className="font-semibold text-white">Wings</span>
              </Link>
              <div className="flex flex-wrap items-center justify-end gap-3">
                <LanguageSwitcher />
                <ManageSubscriptionButton compact />
              </div>
            </div>

            <div className="mx-auto max-w-3xl pb-14 pt-20 text-center sm:pt-24">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-xs font-semibold uppercase text-emerald-300">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Built for personal trainers
              </div>
              <h1 className="text-4xl font-extrabold text-white sm:text-5xl">
                Coaching software that grows with you
              </h1>
              <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
                {hasSubscription
                  ? "Compare your current trainer plan and manage your next stage of growth."
                  : "Start free in the Wings app with up to 2 active clients and monthly AI imports. Starter and Pro include higher allowances, with a 14-day trial on your first paid web subscription. The client app is free; coaching packages are separate."}
              </p>
            </div>

            {accountError && (
              <p
                className="mx-auto mb-6 max-w-2xl rounded-lg border border-red-400/20 bg-red-400/10 px-4 py-3 text-center text-sm text-red-200"
                role="alert"
              >
                {accountError}
              </p>
            )}

            <div className="grid gap-6 lg:grid-cols-3">
              <article
                className="flex flex-col rounded-lg border border-white/10 bg-white/[0.025] p-7 sm:p-9"
                aria-labelledby="pricing-free-plan"
              >
                <h2
                  id="pricing-free-plan"
                  className="text-xl font-bold text-white"
                >
                  {freeTrainerPlan.name}
                </h2>
                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {freeTrainerPlan.description}
                </p>
                <div className="mt-8 flex items-end gap-2">
                  <span className="text-5xl font-black text-white">
                    €{freeTrainerPlan.price}
                  </span>
                  <span className="mb-1.5 text-sm text-slate-400">/ month</span>
                </div>
                <p className="mt-5 text-sm font-semibold text-teal-300">
                  Free in the app. No paid subscription needed.
                </p>
                <p className="mt-7 border-y border-white/10 py-4 text-sm font-semibold text-slate-200">
                  {freeTrainerPlan.limit}
                </p>
                <PricingFeatures plan="free" className="my-7" />
                <Link
                  href="/#download"
                  data-meta-download="options"
                  className="mt-auto flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-center text-sm font-semibold text-white transition hover:border-teal-400/50 hover:bg-white/[0.06]"
                >
                  Get Wings Free
                </Link>
              </article>
              {plans.map((plan) => {
                const isCurrent = currentPlan === plan.key;
                const isUpgrade =
                  currentPlan === "starter" && plan.key === "pro";
                return (
                  <article
                    key={plan.key}
                    className={`relative flex min-h-[560px] flex-col overflow-hidden rounded-lg border p-7 sm:p-9 ${isCurrent ? "border-emerald-400/45 bg-emerald-400/[0.08]" : plan.featured ? "border-emerald-400/35 bg-emerald-400/[0.06]" : "border-white/10 bg-white/[0.025]"}`}
                  >
                    {isCurrent ? (
                      <div className="absolute right-0 top-0 rounded-bl-lg bg-emerald-400 px-4 py-2 text-xs font-bold uppercase text-slate-950">
                        Current plan
                      </div>
                    ) : (
                      plan.featured && (
                        <div className="absolute right-0 top-0 rounded-bl-lg bg-emerald-400 px-4 py-2 text-xs font-bold uppercase text-slate-950">
                          Best for growth
                        </div>
                      )
                    )}

                    <div>
                      <h2 className="text-xl font-bold text-white">
                        {plan.name}
                      </h2>
                      <p className="mt-3 max-w-md text-sm leading-6 text-slate-400">
                        {plan.description}
                      </p>
                    </div>

                    <p className="mt-8 flex flex-wrap items-center gap-3 text-sm">
                      <span className="sr-only">In the app </span>
                      <s className="text-slate-500">&euro;{plan.appPrice}</s>
                      <span className="rounded-full bg-emerald-400/15 px-3 py-1 font-semibold text-emerald-300">
                        {`${WEB_DISCOUNT_PERCENT}% off on the web`}
                      </span>
                    </p>
                    <div className="mt-3 flex items-end gap-2">
                      <span className="sr-only">On the web </span>
                      <span className="text-5xl font-black text-white">
                        &euro;{plan.price}
                      </span>
                      <span className="mb-1.5 text-sm text-slate-400">
                        / month
                      </span>
                    </div>

                    <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-emerald-300">
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                      {!hasSubscription
                        ? "14-day free trial"
                        : isCurrent
                          ? "Your current subscription"
                          : isUpgrade
                            ? "Immediate plan upgrade"
                            : "Managed through Stripe"}
                    </div>

                    <div className="mt-7 border-y border-white/10 py-4 text-sm font-semibold text-slate-200">
                      {plan.limit}
                    </div>

                    <PricingFeatures plan={plan.key} className="mt-7" />

                    <div className="mb-7 mt-7 min-h-16">
                      {isUpgrade && (
                        <p className="text-sm leading-6 text-emerald-100/80">
                          {subscriptionStatus === "trialing"
                            ? `Upgrade immediately with no charge today. Your current trial end date stays the same, then Wings Pro renews at €${plan.price}/month.`
                            : "Upgrade immediately. Stripe will charge only the prorated difference for the remainder of your billing cycle."}
                        </p>
                      )}
                    </div>

                    <PlanButton
                      access={access}
                      planKey={plan.key}
                      featured={plan.featured}
                      currentPlan={currentPlan}
                      loadingPlan={loadingPlan}
                      blocked={Boolean(accountError)}
                    />
                  </article>
                );
              })}
            </div>

            <div className="mt-10 flex flex-col items-center gap-3 text-center">
              <p className="max-w-2xl text-sm leading-7 text-slate-400">
                Monthly allowances reset on the first day of each UTC month. Unused imports do not roll over. You can buy extra workout imports in the mobile app. Nutrition import packs are not yet available. Purchased imports never expire.
              </p>
              {!hasSubscription && (
                <p className="text-sm text-slate-400">
                  Have a promo code? Enter it securely in Stripe Checkout.
                </p>
              )}
              <p className="text-xs text-slate-600">
                Secure billing is handled by Stripe. Wings never receives your
                card details.
              </p>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </Localized>
  );
}
