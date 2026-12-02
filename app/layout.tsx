import type { Metadata } from 'next';
import { inter, manrope } from './fonts';
import Header from '@/components/Header/Header';
import QueryProvider from '@/components/providers/QueryProvider';
import './globals.css';
import { Toaster } from 'react-hot-toast';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://travel-trucks-2026.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'TravelTrucks | Camper Rental & Adventure Vehicles',
    template: '%s | TravelTrucks',
  },
  description:
    'Rent fully equipped campers and motorhomes for your next road trip. Browse our catalog, filter by amenities, and book your camper online.',
  keywords: ['camper rental', 'motorhome hire', 'TravelTrucks', 'RV rental', 'road trip'],
  openGraph: {
    title: 'TravelTrucks — Camper Rental & Adventure Vehicles',
    description:
      'Find and book the ideal camper van or motorhome with kitchen, AC, and full road-trip equipment.',
    url: '/',
    siteName: 'TravelTrucks',
    images: [
      {
        url: '/images/og-preview.jpg',
        width: 1200,
        height: 630,
        alt: 'TravelTrucks camper van on the road',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TravelTrucks — Camper Rental',
    description: 'Browse and book fully equipped campers for your next adventure.',
    images: ['/images/og-preview.jpg'],
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${manrope.variable}`}>
        <QueryProvider>
          <Header />
          <main>{children}</main>
          <Toaster position="top-right"/>
        </QueryProvider>
      </body>
    </html>
  );
}