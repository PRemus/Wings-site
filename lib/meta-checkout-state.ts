export const META_CHECKOUT_KEY = "wings-meta-checkout-v1";
export const META_EVENTS_KEY = "wings-meta-events-v1";
export const CHECKOUT_TTL = 2 * 60 * 60 * 1000;
export type MetaCheckout = {
  eventId: string;
  sessionId: string;
  trainerFingerprint: string;
  plan: "starter" | "pro";
  createdAt: number;
};

export function checkoutSessionId(value: string) {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.hostname !== "checkout.stripe.com")
      return null;
    return (
      url.pathname.match(/\/(cs_(?:live|test)_[a-zA-Z0-9]+)(?:\/|$)/)?.[1] ??
      null
    );
  } catch {
    return null;
  }
}

export function parseMetaCheckout(
  raw: string | null,
  now = Date.now(),
): MetaCheckout | null {
  try {
    const value = JSON.parse(raw ?? "null");
    if (
      !value ||
      !/^[a-zA-Z0-9-]{10,80}$/.test(value.eventId) ||
      !/^cs_(live|test)_[a-zA-Z0-9]+$/.test(value.sessionId) ||
      !/^[a-f0-9]{64}$/.test(value.trainerFingerprint) ||
      !["starter", "pro"].includes(value.plan) ||
      !Number.isFinite(value.createdAt) ||
      value.createdAt > now ||
      now - value.createdAt > CHECKOUT_TTL
    )
      return null;
    return value;
  } catch {
    return null;
  }
}

export type MetaSubscriptionRow = {
  plan_key: string | null;
  status: string | null;
  stripe_subscription_id: string | null;
  created_at: string;
  trial_end: string | null;
  current_period_end: string | null;
};
export function matchesMetaSubscription(
  pending: MetaCheckout,
  row: MetaSubscriptionRow | null,
  now = Date.now(),
) {
  if (
    !row ||
    row.plan_key !== pending.plan ||
    !/^sub_[A-Za-z0-9]+$/.test(row.stripe_subscription_id ?? "") ||
    !["trialing", "active"].includes(row.status ?? "")
  )
    return false;
  const created = Date.parse(row.created_at);
  const end = Date.parse(
    (row.status === "trialing" ? row.trial_end : row.current_period_end) ?? "",
  );
  return (
    Number.isFinite(created) &&
    created >= pending.createdAt - 30_000 &&
    created <= now + 60_000 &&
    end > now
  );
}
