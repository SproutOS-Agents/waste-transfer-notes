import type { ReactNode } from "react"
import "./globals.css"

export const metadata = { title: "Waste Transfer Notes", description: "Getting rid of rubbish." }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
