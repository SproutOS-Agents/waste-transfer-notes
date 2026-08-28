import { NextResponse } from "next/server"
import { price } from "../../../lib/pricing"
import { stripe } from "../../../lib/stripe"

export const runtime = "nodejs"

export async function POST() {
  const client = stripe()
  if (!client) {
    return NextResponse.json({ error: "payments not configured" }, { status: 503 })
  }

  const host = process.env.NEXT_PUBLIC_HOST_URL ?? "http://localhost:3000"
  const { cents, currency } = price()

  const session = await client.checkout.sessions.create({
    mode: "payment",
    line_items: [{
      quantity: 1,
      price_data: {
        currency,
        unit_amount: cents,
        product_data: { name: process.env.PRODUCT_NAME ?? "Subscription" },
      },
    }],
    success_url: `${host}/thanks?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${host}/`,
  })

  return NextResponse.json({ url: session.url })
}
