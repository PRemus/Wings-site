import { getAuthenticatedTrainer } from "@/lib/trainer-auth";
import { getWingsSupabase } from "@/lib/supabase-wings";
import { hasMarketingConsent } from "./cookie-consent";
import { META_PIXEL_ID } from "./meta-config";
import { canUseMeta, metaEventId, track, verifyMetaBilling } from "./metaPixel";
import { pageLanguage } from "./site-language";
import { trainerPlans, type PlanKey } from "./plans";
import {
  checkoutSessionId,
  matchesMetaSubscription,
  META_CHECKOUT_KEY,
  META_EVENTS_KEY,
  parseMetaCheckout,
  type MetaSubscriptionRow,
} from "./meta-checkout-state";

async function fingerprint(value: string) {
  return [
    ...new Uint8Array(
      await window.crypto.subtle.digest(
        "SHA-256",
        new TextEncoder().encode(value),
      ),
    ),
  ]
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

export async function rememberMetaCheckout(
  url: string,
  plan: PlanKey,
  trainerId: string,
) {
  try {
    if (!canUseMeta()) return;
    const sessionId = checkoutSessionId(url);
    const eventId = metaEventId();
    if (!sessionId || !eventId) return; // Upgrades are not new subscriptions.
    const trainerFingerprint = await fingerprint(trainerId);
    if (!hasMarketingConsent()) return;
    window.sessionStorage.setItem(
      META_CHECKOUT_KEY,
      JSON.stringify({
        eventId,
        sessionId,
        trainerFingerprint,
        plan,
        createdAt: Date.now(),
      }),
    );
  } catch {
    /* Optional attribution never blocks Stripe navigation. */
  }
}

export async function verifyMetaCheckout(signal: AbortSignal) {
  try {
    if (!META_PIXEL_ID || !hasMarketingConsent()) return;
    const pending = parseMetaCheckout(
      window.sessionStorage.getItem(META_CHECKOUT_KEY),
    );
    const sessionId = new URLSearchParams(window.location.search).get(
      "session_id",
    );
    if (!pending || sessionId !== pending.sessionId) return;
    const trainer = await getAuthenticatedTrainer();
    if (
      !trainer ||
      (await fingerprint(trainer.user.id)) !== pending.trainerFingerprint
    )
      return;
    for (
      let attempt = 0;
      attempt < 6 && !signal.aborted && hasMarketingConsent();
      attempt++
    ) {
      const { data, error } = await getWingsSupabase()
        .from("trainer_subscriptions")
        .select(
          "plan_key,status,stripe_subscription_id,created_at,trial_end,current_period_end",
        )
        .eq("trainer_id", trainer.user.id)
        .eq("plan_key", pending.plan)
        .gte("created_at", new Date(pending.createdAt - 30_000).toISOString())
        .order("created_at", { ascending: false })
        .limit(1)
        .abortSignal(signal)
        .maybeSingle();
      const row = data as MetaSubscriptionRow | null;
      if (
        !error &&
        matchesMetaSubscription(pending, row) &&
        !signal.aborted &&
        hasMarketingConsent()
      ) {
        // Never expose the Checkout Session ID to the browser Pixel SDK.
        window.history.replaceState(
          window.history.state,
          "",
          "/billing/success",
        );
        verifyMetaBilling({
          eventId: pending.eventId,
          plan: pending.plan,
          value:
            row!.status === "trialing"
              ? 0
              : trainerPlans.find((plan) => plan.key === pending.plan)!.price,
        });
        return;
      }
      if (error || signal.aborted) return;
      await new Promise<void>((resolve) => {
        const timer = window.setTimeout(resolve, 2000);
        signal.addEventListener(
          "abort",
          () => {
            window.clearTimeout(timer);
            resolve();
          },
          { once: true },
        );
      });
    }
  } catch {
    /* An unverified return produces no conversion and no UI error. */
  }
}

const sent = new Set<string>();
export function completeSubscriptionEvent(subscription: {
  eventId: string;
  plan: PlanKey;
  value: number;
}) {
  try {
    const history: unknown = JSON.parse(
      window.sessionStorage.getItem(META_EVENTS_KEY) ?? "[]",
    );
    const previous = Array.isArray(history)
      ? history.filter((id) => typeof id === "string").slice(-20)
      : [];
    if (
      sent.has(subscription.eventId) ||
      previous.includes(subscription.eventId)
    )
      return;
    if (
      !track(
        "Subscribe",
        {
          value: subscription.value,
          currency: "EUR",
          plan: subscription.plan,
          language: pageLanguage(),
          content_name: "Wings subscription",
        },
        { event_id: subscription.eventId },
      )
    )
      return;
    sent.add(subscription.eventId);
    window.sessionStorage.setItem(
      META_EVENTS_KEY,
      JSON.stringify([...previous, subscription.eventId].slice(-20)),
    );
    window.sessionStorage.removeItem(META_CHECKOUT_KEY);
  } catch {
    /* No authentication or payment behavior depends on attribution. */
  }
}
