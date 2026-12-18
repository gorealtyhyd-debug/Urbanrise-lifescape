import type {Metadata, Viewport} from 'next';
import {Cormorant_Garamond, Jost} from 'next/font/google';
import type {ReactNode} from 'react';
import {SITE} from '@/lib/site';
import './globals.css';

// Fonts are downloaded once at build time and served from your own site
const serif = Cormorant_Garamond({subsets: ['latin'], style: ['normal', 'italic'], weight: 'variable', variable: '--font-cormorant', display: 'swap'});
const sans = Jost({subsets: ['latin'], weight: 'variable', variable: '--font-jost', display: 'swap'});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.title,
  description: SITE.description,
  keywords: SITE.keywords,
  applicationName: SITE.name,
  authors: [{name: SITE.name, url: SITE.url}],
  creator: SITE.name,
  publisher: SITE.name,
  category: 'Real Estate',
  alternates: {
    canonical: `${SITE.url}/`,
    languages: {'en-IN': `${SITE.url}/`, 'x-default': `${SITE.url}/`},
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: `${SITE.url}/`,
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    images: [{url: `${SITE.url}/share.jpg`, width: 1200, height: 630, alt: 'Urbanrise The Lifescape luxury G+2 villa in Rajendranagar, Hyderabad'}],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE.title,
    description: SITE.description,
    images: [`${SITE.url}/share.jpg`],
  },
  other: {
    'geo.region': SITE.geo.region,
    'geo.placename': SITE.geo.placename,
    'geo.position': `${SITE.geo.lat};${SITE.geo.lng}`,
    ICBM: `${SITE.geo.lat}, ${SITE.geo.lng}`,
    distribution: 'global',
    coverage: 'Hyderabad, Telangana, India',
    rating: 'general',
  },
  formatDetection: {telephone: false},
};
export const viewport: Viewport = {themeColor: '#1f4a3a', width: 'device-width', initialScale: 1};

export default function RootLayout({children}: {children: ReactNode}) {
  return (
    <html lang="en-IN" className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
