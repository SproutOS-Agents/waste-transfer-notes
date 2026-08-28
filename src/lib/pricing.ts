// The price is server-side only. The checkout route is unauthenticated, so it
// must never accept a client-supplied amount.

export type Price = { cents: number; currency: string }

export function price(): Price {
  const cents = Number.parseInt(process.env.PRICE_CENTS ?? "", 10)
  if (!Number.isFinite(cents) || cents <= 0) {
    throw new Error("PRICE_CENTS must be a positive integer")
  }
  return { cents, currency: (process.env.PRICE_CURRENCY || "gbp").toLowerCase() }
}

// Rule 0: what is left of one unit after the costs that unit causes.
// Stripe UK standard is 1.5% + 20p domestic; use 2.9% + 30c for non-UK cards.
export function contributionMargin(p: Price, opts: {
  feePct: number
  feeFixedCents: number
  variableCostCents: number
  refundRate: number
}): number {
  const fees = p.cents * opts.feePct + opts.feeFixedCents
  const net = p.cents - fees - opts.variableCostCents
  return Math.round(net * (1 - opts.refundRate))
}
