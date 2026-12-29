import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Noto_Sans_KR, Noto_Serif_KR } from 'next/font/google'
import './globals.css'

const notoSans = Noto_Sans_KR({
  weight: ['400', '500', '700'],
  variable: '--font-noto-sans-kr',
  preload: false,
  display: 'swap',
})

const notoSerif = Noto_Serif_KR({
  weight: ['400', '500', '600'],
  variable: '--font-noto-serif-kr',
  preload: false,
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'ONDO 온도 — 일상의 온도를 고르는 셀렉트숍',
  description:
    '좋은 소재와 오래 입는 디자인. 30대 여성을 위한 의류, 가방, 주얼리 셀렉트숍 ONDO.',
  generator: 'v0.app',
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#f3f2ee',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ko" className={`${notoSans.variable} ${notoSerif.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
