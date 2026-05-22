import type { Metadata, Viewport } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const SITE_URL = 'https://www.aacc77.fr';
const SITE_NAME = 'AACC';

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F6F2E9' },
    { media: '(prefers-color-scheme: dark)', color: '#0E1116' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'AACC — Tests psychotechniques agréés pour le permis de conduire',
    template: '%s | AACC',
  },
  description:
    "L'association AACC organise des tests psychotechniques pour la récupération du permis de conduire partout en France. Psychologues agréés ADELI, tarifs transparents (à partir de 80 €), entraînement gratuit inclus. 99 % de réussite depuis 2009.",
  keywords: [
    'test psychotechnique',
    'test psychotechnique permis',
    'permis de conduire',
    'récupération permis',
    'suspension permis',
    'annulation permis',
    'invalidation permis',
    'psychologue agréé',
    'psychologue ADELI',
    'AACC',
    'AACC77',
    'visite médicale permis',
    'lettre 48SI',
    'commission médicale',
    'centre psychotechnique',
  ],
  authors: [{ name: 'AACC — Association loi 1901', url: SITE_URL }],
  creator: 'AACC',
  publisher: 'AACC',
  applicationName: SITE_NAME,
  category: 'health',
  classification: 'Health & Wellness',
  formatDetection: {
    telephone: true,
    address: true,
    email: true,
  },
  alternates: {
    canonical: '/',
    languages: { 'fr-FR': '/' },
  },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: 'AACC — Tests psychotechniques agréés depuis 2009',
    description:
      "Association loi 1901. Tests psychotechniques pour le permis avec des psychologues agréés ADELI partout en France. Tarifs transparents, entraînement gratuit, 99 % de réussite.",
    images: [
      {
        url: '/og-default.png',
        width: 1200,
        height: 630,
        alt: 'AACC — Tests psychotechniques associatifs',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AACC — Tests psychotechniques agréés',
    description:
      'Association loi 1901. Psychologues agréés, tarifs transparents, entraînement gratuit.',
    images: ['/og-default.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-32.png', type: 'image/png', sizes: '32x32' },
      { url: '/favicon-16.png', type: 'image/png', sizes: '16x16' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/manifest.webmanifest',
  verification: {
    // À remplir avant déploiement production
    // google: 'xxxxxxxxxxxxx',
    // other: { 'msvalidate.01': 'xxxxx' },
  },
};

// JSON-LD global : Organization + WebSite + Service
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['NGO', 'Organization', 'LocalBusiness'],
      '@id': `${SITE_URL}/#organization`,
      name: 'A.A.C.C — Association pour l\'Action d\'une Conduite Citoyenne',
      alternateName: ['AACC', 'AACC77'],
      url: SITE_URL,
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.png`, width: 512, height: 512 },
      image: `${SITE_URL}/og-default.png`,
      foundingDate: '2009',
      description: 'Association loi 1901 fondée en 2009, organisant les tests psychotechniques obligatoires à la récupération du permis de conduire. Réseau national de psychologues diplômés d\'État. Une partie des bénéfices reversée à des actions de sécurité routière.',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '3 Rue de l\'Éperon',
        addressLocality: 'Melun',
        postalCode: '77000',
        addressRegion: 'Île-de-France',
        addressCountry: 'FR',
      },
      geo: { '@type': 'GeoCoordinates', latitude: 48.5414, longitude: 2.6601 },
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: '+33-9-50-07-60-29',
          contactType: 'customer service',
          availableLanguage: ['fr'],
          areaServed: 'FR',
          hoursAvailable: 'Mo-Fr 09:00-18:00',
        },
      ],
      sameAs: ['https://www.facebook.com/Association.AACC'],
      areaServed: { '@type': 'Country', name: 'France' },
      knowsAbout: [
        'Test psychotechnique',
        'Permis de conduire',
        'Récupération de permis',
        'Suspension de permis',
        'Annulation de permis',
        'Invalidation de permis',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: "Tests psychotechniques agréés pour le permis de conduire — Association loi 1901",
      publisher: { '@id': `${SITE_URL}/#organization` },
      inLanguage: 'fr-FR',
      potentialAction: [
        {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: `${SITE_URL}/psychologues?q={search_term_string}`,
          },
          'query-input': 'required name=search_term_string',
        },
      ],
    },
    {
      '@type': 'Service',
      '@id': `${SITE_URL}/#service`,
      name: 'Test psychotechnique pour le permis de conduire',
      provider: { '@id': `${SITE_URL}/#organization` },
      serviceType: 'Psychotechnical assessment for driver\'s license recovery',
      areaServed: { '@type': 'Country', name: 'France' },
      audience: { '@type': 'PeopleAudience', audienceType: 'Conducteurs ayant perdu leur permis' },
      offers: {
        '@type': 'AggregateOffer',
        lowPrice: '80',
        highPrice: '120',
        priceCurrency: 'EUR',
        availability: 'https://schema.org/InStock',
        offerCount: '500',
      },
      description: 'Évaluation psychotechnique obligatoire pour la récupération du permis après suspension d\'au moins 6 mois, annulation ou invalidation. Réalisée par des psychologues diplômés d\'État (ADELI).',
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..700;1,9..144,300..700&family=Inter:wght@300..700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-ink focus:text-cream focus:px-4 focus:py-2 focus:rounded">
          Aller au contenu principal
        </a>
        <Navbar />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
