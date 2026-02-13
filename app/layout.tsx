import type { Metadata, Viewport } from 'next'
import { Outfit } from 'next/font/google'

import './globals.css'

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  weight: ['400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: 'revx - Award Winning Technology Services Since 2002',
  description:
    'Cloud, Cyber, AI, Engineering. Managed Services, Consultancy & Advisory, Professional Services. revx brings together Managed Cloud, DevOps, Data and AI under one roof.',
}

export const viewport: Viewport = {
  themeColor: '#0A1B2E',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={outfit.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
