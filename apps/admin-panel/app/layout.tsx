import './globals.css'
import { Inter } from 'next/font/google'
import type { Metadata } from 'next'
import GlobalLayout from '@/components/GlobalLayout'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Kabadi Man - Admin Panel',
  description: 'Central control system for Kabadi Man operations',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <GlobalLayout>{children}</GlobalLayout>
      </body>
    </html>
  )
}
