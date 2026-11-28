import type { Metadata } from 'next';
import { inter, manrope } from './fonts';
import Header from '@/components/Header/Header';
import QueryProvider from '@/components/providers/QueryProvider';
import './globals.css';
import { Toaster } from 'react-hot-toast';

export const metadata: Metadata = {
  title: 'TravelTrucks — Camper Rental',
  description: 'Campers of your dreams. Rent a camper for your next trip.',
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