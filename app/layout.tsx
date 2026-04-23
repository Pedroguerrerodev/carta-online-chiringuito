import type { Metadata, Viewport } from 'next'
import { Inter, Instrument_Serif } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { LanguageProvider } from '@/lib/i18n'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://mardeluz.es'),
  title: {
    default: 'Mar de Luz — Chiringuito · Málaga',
    template: '%s · Mar de Luz',
  },
  description:
    'Donde el Mediterráneo se sienta a tu mesa. Pescado fresco, espetos al fuego de leña y la mejor puesta de sol de la Costa del Sol. Malagueta, Málaga.',
  applicationName: 'Mar de Luz',
  keywords: [
    'chiringuito Málaga',
    'restaurante Malagueta',
    'espetos Málaga',
    'pescado fresco',
    'carta online',
    'paseo marítimo Pablo Ruiz Picasso',
    'Costa del Sol',
  ],
  authors: [{ name: 'Pedro Guerrero Pinta', url: 'https://pedroguerrero.dev' }],
  creator: 'Pedro Guerrero Pinta',
  generator: 'Diseñado por Pedro Guerrero Pinta',
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    alternateLocale: ['en_GB'],
    title: 'Mar de Luz — Chiringuito · Málaga',
    description:
      'Pescado fresco, espetos al fuego y la mejor puesta de sol de la Costa del Sol.',
    siteName: 'Mar de Luz',
    images: [
      {
        url: '/mardeluz/hero-mar.jpg',
        width: 1200,
        height: 630,
        alt: 'Mar Mediterráneo desde Málaga al atardecer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mar de Luz — Chiringuito · Málaga',
    description:
      'Pescado fresco, espetos al fuego y la mejor puesta de sol de la Costa del Sol.',
    images: ['/mardeluz/hero-mar.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
    },
  },
  alternates: {
    languages: {
      es: '/',
      en: '/',
    },
  },
}

export const viewport: Viewport = {
  themeColor: '#0e1e2e',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  colorScheme: 'dark',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`bg-background ${inter.variable} ${instrumentSerif.variable}`}>
      <body className="font-sans antialiased">
        <LanguageProvider>
          <div className="noise" aria-hidden="true" />
          {children}
          {process.env.NODE_ENV === 'production' && <Analytics />}
        </LanguageProvider>
      </body>
    </html>
  )
}
