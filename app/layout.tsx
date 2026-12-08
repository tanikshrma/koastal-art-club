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
    default: 'Koastal Art Club | Creative Beachside Workshops in Goa',
    template: '%s | Koastal Art Club',
  },
  description:
    'Explore beginner-friendly art and craft workshops with Koastal Art Club at Yazu Goa, Marquis Beach Resort. Join us every Wednesday and Saturday, 4 PM to 6 PM. All materials included.',
  keywords: [
    'Koastal Art Club',
    'Yazu Goa workshops',
    'Marquis Beach Resort Goa art workshops',
    'beachside art workshops Goa',
    'shell painting Goa',
    'foam clay crafts Goa',
    'fluid art workshop Goa',
    'canvas painting Goa',
    'private art workshops Goa',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Koastal Art Club | Creative Beachside Workshops in Goa',
    description:
      'Beginner-friendly beachside art and craft workshops in collaboration with Yazu Goa & Marquis Beach Resort. Every Wednesday & Saturday, 4 PM – 6 PM. All materials included.',
    url: siteUrl,
    type: 'website',
    siteName: 'Koastal Art Club',
    locale: 'en_IN',
    images: [
      {
        url: '/images/hero/hero-seashells.webp',
        width: 1200,
        height: 800,
        alt: 'Hand-painted coastal seashells and creative beachside art workshops by Koastal Art Club at Yazu Goa, Marquis Beach Resort',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Koastal Art Club | Creative Beachside Workshops in Goa',
    description:
      'Creative workshops at the beach with Koastal Art Club × Yazu Goa × Marquis Beach Resort. Every Wednesday & Saturday, 4 PM – 6 PM. Beginner-friendly & all materials included.',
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
    'Beginner-friendly creative beachside art and craft workshops in collaboration with Yazu Goa and Marquis Beach Resort. Every Wednesday and Saturday, 4 PM to 6 PM. All materials included.',
  areaServed: {
    '@type': 'Place',
    name: 'Yazu Goa, Marquis Beach Resort, North Goa, India',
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
