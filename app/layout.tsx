import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Outfit } from 'next/font/google';
import { BRAND } from '@/data/koastal';
import { getSiteUrl } from '@/lib/site';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
});

const siteUrl = getSiteUrl();

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#F8F1E6',
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Koastal Art Club | Art Workshops in a Coastal Setting',
    template: '%s | Koastal Art Club',
  },
  description:
    'Explore beginner-friendly art workshops with Koastal Art Club at Marquis Beach Resort, exclusively for resort guests. Join us every Wednesday and Saturday, 4 PM to 6 PM. All materials included.',
  keywords: [
    'Koastal Art Club',
    'Marquis Beach Resort Goa art workshops',
    'coastal art workshops Goa',
    'shell decoupage Goa',
    'shell painting Goa',
    'concrete tray painting Goa',
    'canvas painting Goa',
    'private art workshops Goa',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Koastal Art Club | Art Workshops in a Coastal Setting',
    description:
      'Beginner-friendly coastal art workshops in collaboration with Marquis Beach Resort, exclusively for resort guests. Every Wednesday & Saturday, 4 PM – 6 PM. All materials included.',
    url: siteUrl,
    type: 'website',
    siteName: 'Koastal Art Club',
    locale: 'en_IN',
    images: [
      {
        url: '/images/hero/hero-seashells.webp',
        width: 1200,
        height: 800,
        alt: 'Hand-painted coastal seashells and creative art workshops by Koastal Art Club at Marquis Beach Resort',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Koastal Art Club | Art Workshops in a Coastal Setting',
    description:
      'Art workshops in a coastal setting with Koastal Art Club × Marquis Beach Resort, exclusively for resort guests. Every Wednesday & Saturday, 4 PM – 6 PM.',
    images: ['/images/hero/hero-seashells.webp'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Koastal Art Club',
  url: siteUrl,
  telephone: BRAND.phoneE164,
  description:
    'Beginner-friendly creative art workshops in collaboration with Marquis Beach Resort, exclusively for resort guests. Every Wednesday and Saturday, 4 PM to 6 PM. All materials included.',
  areaServed: {
    '@type': 'Place',
    name: 'Marquis Beach Resort, North Goa, India',
  },
  sameAs: [BRAND.instagramUrl],
  image: `${siteUrl}/images/hero/hero-seashells.webp`,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${outfit.variable}`}>
      <body
        suppressHydrationWarning
        className="bg-[#F8F1E6] text-[#252525] font-sans antialiased selection:bg-[#10483D] selection:text-[#FFF9EF] overflow-x-hidden"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
