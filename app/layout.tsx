import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'วัยวัฒน์ (Waiwat)',
  description: 'A civic-tech platform transforming elderly wisdom into living AR heritage',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  )
}
