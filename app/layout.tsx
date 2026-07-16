import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://jr-visuals.com'),
  title: {
    default: 'JR Visuals — Sportfotografie von Joshua Rathjens',
    template: '%s — JR Visuals',
  },
  description:
    'JR Visuals ist Sportfotografie, die Momente festhält. Emotionale Fußball- und Sportfotografie für Spieler, Vereine und Teams. Jetzt Buchungsanfrage senden.',
  keywords: [
    'Sportfotografie',
    'Fußballfotografie',
    'JR Visuals',
    'Joshua Rathjens',
    'Spielbegleitung',
    'Spielerportraits',
    'Teamfotografie',
  ],
  authors: [{ name: 'Joshua Rathjens' }],
  openGraph: {
    title: 'JR Visuals — Sportfotografie, die Momente festhält',
    description:
      'Emotionale Fußball- und Sportfotografie für Spieler, Vereine und Teams.',
    type: 'website',
    locale: 'de_DE',
    images: ['/images/hero.png'],
  },
  generator: 'v0.app',
}

export const viewport: Viewport = {
  themeColor: '#080808',
  colorScheme: 'dark',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="de" className={`${inter.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
