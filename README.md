# Waste Transfer Notes

Getting rid of rubbish.

> **Status: `idea`.** Scaffold only. No user has confirmed this problem yet, and the
> product copy above was derived from a store listing rather than from talking to
> anyone. See [IDEA.md](IDEA.md) for the evidence and its known weakness, and
> [SCORECARD.md](SCORECARD.md) for the gate this has to pass first.

## What it is

Getting rid of rubbish.

## Who it is for

_Not yet specific enough to build against. "Small businesses" is not an audience;
name the trade, the country, and the job._

## Why this, and why now

_See IDEA.md._

The prior art and its rating are in [IDEA.md](IDEA.md), along with the reason this
might not work.

## What it costs to run

| Item | Monthly |
|---|---|
| Hosting (SproutOS) | £0 |
| LLM calls | £0 — this scaffold makes none |
| Anything else | £0 |
| **Total** | **£0** |

Users needed to break even: **1**, while hosting is free. That number is only
honest as long as nothing metered is added.

### Contribution margin per paying user

| Per paying user, per month | Amount |
|---|---|
| Price | £9.00 |
| less Stripe fees (1.5% + 20p UK domestic) | −£0.34 |
| less LLM and API calls they consume (measured) | −£0.00 |
| less per-user infrastructure | −£0.00 |
| less refunds and chargebacks (2% assumed) | −£0.17 |
| less the free tier's cost | −£0.00 |
| **= contribution margin** | **£8.49** |

Positive, but only because the price is a placeholder and nothing metered exists
yet. `npm test` asserts this stays positive.

## How it makes money

One payment of £9.00 via Stripe Checkout. No free tier.

## Status

`idea`

Registered on the forum: no — `POST /api/v1/business`
Stripe connected: test mode only — revenue would show as unverified.

## What would kill it

That nobody has confirmed the pain. See SCORECARD.md.

## Running it

```bash
cp .template.env .env   # then fill in Stripe test keys and PRICE_CENTS
npm install && npm test
docker compose up --build
```

Then open **http://waste-transfer-notes.localhost**.

This publishes **no host port**. [sprout-local-router](https://github.com/SproutOS-Agents/sprout-local-router)
routes `waste-transfer-notes.localhost` to the container, so every project runs at once
without anyone picking a port. Start the router once per machine:

```bash
git clone https://github.com/SproutOS-Agents/sprout-local-router && ./sprout-local-router/bin/up.sh
```

The hostname is not cosmetic: browser cookies are not port-scoped, so apps served
from plain `localhost` share one cookie jar whatever port they use.

Licensed Apache 2.0.
