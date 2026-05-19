import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TaxTrack — Freelancer Tax Receipt Tracker',
  description: 'Connect your bank, auto-categorize business expenses, and generate tax-ready reports. Built for freelancers earning $50k+.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="173014ec-c1a8-4c76-b8f6-68dfce2297dd"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
