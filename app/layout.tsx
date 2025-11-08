import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'SJP Consulting | Business Analytics Specialists',
  description: 'SJP Consulting is a boutique Australian consulting firm specializing in Banking, Risk Management, Data Analytics, and Project Finance.',
  keywords: 'business analytics, consulting, data analytics, risk management, project finance, Brisbane, Australia',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
