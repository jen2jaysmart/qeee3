import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "Layer Cake - The Sweetest Meme Coin 🍰",
  description:
    "Join the Layer Cake community - where every slice counts! The most delicious meme coin on the blockchain.",
  generator: "v0.app",
  keywords: "Layer Cake, meme coin, crypto, blockchain, DeFi, community",
  openGraph: {
    title: "Layer Cake - The Sweetest Meme Coin",
    description: "Join the Layer Cake community - where every slice counts!",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Layer Cake - The Sweetest Meme Coin",
    description: "Join the Layer Cake community - where every slice counts!",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
