import '@fontsource-variable/geist'
import '@fontsource/geist-mono/400.css'
import '@fontsource/geist-mono/500.css'
import './site.css'
import './internal.css'
import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import { SITE } from '@/lib/site'

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://ayudhaevent.com').replace(/\/$/, '')

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE.name}: Sewa Alat Pesta & Event Bandung`,
    template: `%s | ${SITE.name} Bandung`,
  },
  description:
    'Spesialis sewa alat pesta & peralatan event Kota Bandung: tenda roder, kursi Tiffany, Futura, panggung, sound system & lighting 24 jam.',
  keywords: [
    'sewa alat pesta bandung',
    'spesialis sewa alat pesta bandung',
    'spesialis sewa peralatan event bandung',
    'rental alat pesta kota bandung',
    'sewa peralatan event bandung',
    'sewa tenda roder bandung',
    'sewa kursi tiffany bandung',
    'sewa kursi futura bandung',
    'sewa panggung bandung',
    'sewa sound system bandung',
    'ayudha event',
  ],
  openGraph: {
    siteName: SITE.fullName,
    title: `${SITE.name}: Sewa Alat Pesta & Event Bandung`,
    description:
      'Spesialis sewa alat pesta & peralatan event Kota Bandung: tenda roder, kursi Tiffany, Futura, panggung, sound system & lighting 24 jam.',
    locale: 'id_ID',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  verification: {
    google: '0hHqsL8BUstc3Ad18SBp1ZtP_z2Tj6OvXFwsob8gigU',
    other: {
      'msvalidate.01': 'BA18B25C33200E3FB9F98D8800AC9E54',
    },
  },
}

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#F4F3EF' }

const LOCAL_BUSINESS_JSONLD = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: SITE.fullName,
  alternateName: SITE.name,
  description: SITE.description,
  url: SITE_URL,
  telephone: '+62-877-8633-6999',
  email: SITE.email,
  priceRange: 'Rp',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Jl. Rancamalang No.31, Margaasih',
    addressLocality: 'Bandung',
    addressRegion: 'Jawa Barat',
    postalCode: '40215',
    addressCountry: 'ID',
  },
  areaServed: ['Kota Bandung', 'Kabupaten Bandung', 'Kota Cimahi', 'Bandung Barat', 'Jawa Barat'],
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    },
  ],
  sameAs: [`https://www.instagram.com/${SITE.instagram}`],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.4',
    reviewCount: '150',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-MJ78RX4R"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(LOCAL_BUSINESS_JSONLD) }}
        />
        {children}
      </body>
    </html>
  )
}
