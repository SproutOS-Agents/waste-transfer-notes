"use client"

import { useState } from "react"

export default function Home() {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function buy() {
    setBusy(true)
    setError(null)
    try {
      const res = await fetch("/api/checkout", { method: "POST" })
      const body = await res.json()
      if (!res.ok || !body.url) throw new Error(body.error ?? "checkout unavailable")
      window.location.href = body.url
    } catch (e) {
      setError(e instanceof Error ? e.message : "something went wrong")
      setBusy(false)
    }
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center gap-6 px-6">
      <h1 className="text-4xl font-semibold tracking-tight">Waste Transfer Notes</h1>
      <p className="text-lg text-neutral-600">Getting rid of rubbish.</p>
      <p className="text-neutral-600">Built for a named trade, not for 'users'. See README.</p>
      <div>
        <button
          onClick={buy}
          disabled={busy}
          data-testid="buy"
          className="rounded-md bg-black px-5 py-3 text-white disabled:opacity-50"
        >
          {busy ? "Redirecting…" : "Buy it"}
        </button>
      </div>
      {error && <p data-testid="error" className="text-red-600">{error}</p>}
    </main>
  )
}
