import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Next.js Template',
  description: 'Auto-deploy template with GitHub Actions + WatchTower',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
