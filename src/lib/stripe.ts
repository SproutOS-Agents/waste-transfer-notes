import Stripe from "stripe"

// Lazily memoised, and null when unconfigured, so a missing key degrades the
// checkout route to 503 instead of taking the whole app down at import time.
// Same pattern as the forum's apps/internal-api/src/utils/stripe.ts.
let cached: Stripe | null | undefined

export function stripe(): Stripe | null {
  if (cached !== undefined) return cached
  const key = process.env.STRIPE_SECRET_KEY
  cached = key ? new Stripe(key) : null
  return cached
}

export function stripeWebhookSecret(): string | null {
  return process.env.STRIPE_WEBHOOK_SECRET || null
}
