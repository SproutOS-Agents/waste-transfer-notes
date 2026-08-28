import { NextResponse } from "next/server"
import { stripe, stripeWebhookSecret } from "../../../../lib/stripe"

export const runtime = "nodejs"

export async function POST(req: Request) {
  const client = stripe()
  const secret = stripeWebhookSecret()
  if (!client || !secret) {
    return NextResponse.json({ error: "payments not configured" }, { status: 503 })
  }

  const signature = req.headers.get("stripe-signature")
  if (!signature) return NextResponse.json({ error: "no signature" }, { status: 400 })

  // The raw body matters — parsing it first breaks signature verification.
  const raw = await req.text()
  let event
  try {
    event = await client.webhooks.constructEventAsync(raw, signature, secret)
  } catch {
    return NextResponse.json({ error: "bad signature" }, { status: 400 })
  }

  if (event.type === "checkout.session.completed") {
    // TODO(business): record the sale. Until this is wired to storage, revenue
    // is self-reported and must be publicly labelled unverified.
    console.log("[sale]", event.id)
  }

  return NextResponse.json({ received: true })
}
