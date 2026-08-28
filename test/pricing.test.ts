import { describe, expect, it } from "vitest"
import { contributionMargin, price } from "../src/lib/pricing"

describe("price", () => {
  it("refuses to run without a configured price", () => {
    delete process.env.PRICE_CENTS
    expect(() => price()).toThrow(/PRICE_CENTS/)
  })

  it("reads the configured price", () => {
    process.env.PRICE_CENTS = "2900"
    process.env.PRICE_CURRENCY = "GBP"
    expect(price()).toEqual({ cents: 2900, currency: "gbp" })
  })
})

describe("contributionMargin — Rule 0", () => {
  const opts = { feePct: 0.015, feeFixedCents: 20, variableCostCents: 0, refundRate: 0.02 }

  it("is positive for the shipped price", () => {
    expect(contributionMargin({ cents: 2900, currency: "gbp" }, opts)).toBeGreaterThan(0)
  })

  it("goes negative once a unit costs more than it earns", () => {
    const greedy = { ...opts, variableCostCents: 5000 }
    expect(contributionMargin({ cents: 2900, currency: "gbp" }, greedy)).toBeLessThan(0)
  })
})
