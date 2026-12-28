import type { Metadata } from 'next'
import './globals.css'
import { getSiteSettings } from '@/lib/settings'
import { SITE_URL } from '@/lib/siteUrl'

const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY

const DEFAULT_DESCRIPTION = 'Spécialistes de la construction en bois sur mesure : charpentes, terrasses, pergolas, cabanes. Artisans passionnés.'

const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'OliWood, charpenterie et construction bois dans le Jura',
    template: '%s | OliWood',
  },
  description: DEFAULT_DESCRIPTION,
  keywords: ['charpente', 'bois', 'terrasse', 'pergola', 'cabane', 'construction bois', 'artisan'],
  alternates: {
    canonical: './',
  },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    siteName: 'OliWood',
    url: './',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()
  return {
    ...baseMetadata,
    description: settings?.metaDescription || DEFAULT_DESCRIPTION,
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Khand:wght@300;400;500;600;700&family=Oleo+Script:wght@400;700&family=Playfair+Display:wght@700;900&family=Inter:wght@300;400;500;600&display=swap"
        />
        {/* reCAPTCHA v3 */}
        {RECAPTCHA_SITE_KEY && (
          <script
            src={`https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`}
            async
            defer
          />
        )}
      </head>
      <body>{children}</body>
    </html>
  )
}
