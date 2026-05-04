import type { Metadata } from 'next'
import { DM_Sans, Fraunces, Caveat } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const dmSans = DM_Sans({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-dm-sans',
  weight: ['400', '500', '600', '700'],
})

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
})

const caveat = Caveat({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-caveat',
  weight: ['400', '500', '600', '700'],
})

// ЗАМЕНИТЬ: Обновите метаданные для конкретного ресторана
export const metadata: Metadata = {
  title: '[НАЗВАНИЕ РЕСТОРАНА] — [СЛОГАН]',
  description: '[ОПИСАНИЕ РЕСТОРАНА ДЛЯ SEO — 150-160 СИМВОЛОВ]',
  keywords: '[КЛЮЧЕВЫЕ СЛОВА ЧЕРЕЗ ЗАПЯТУЮ]',
  openGraph: {
    title: '[НАЗВАНИЕ РЕСТОРАНА]',
    description: '[КРАТКОЕ ОПИСАНИЕ]',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru" className={`${dmSans.variable} ${fraunces.variable} ${caveat.variable} bg-cream`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
