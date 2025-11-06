import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Debunking a Narrative MVP of 2024',
  description: 'A data-driven analysis debunking the narrative and proving Lamar Jackson was the statistical MVP over Josh Allen in 2024',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}
