import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'PC FPS Optimizer - Boost Performance & Reduce Latency',
  description: 'Optimize your PC for maximum FPS, low ping, and minimal latency for gaming',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gray-900 text-white">{children}</body>
    </html>
  )
}
