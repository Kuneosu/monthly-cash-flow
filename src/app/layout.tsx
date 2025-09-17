import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Monthly Cash Flow Tracker',
  description: '월간 현금 흐름 추적 애플리케이션',
  keywords: ['현금흐름', '가계부', '재정관리', '예산관리'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body className={inter.className}>
        <div id="root">{children}</div>
      </body>
    </html>
  )
}