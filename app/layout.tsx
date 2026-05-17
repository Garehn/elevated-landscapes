import type { Metadata } from 'next';
import { Inter, Fraunces } from 'next/font/google';
import { Header } from '@/components/site/Header';
import { Footer } from '@/components/site/Footer';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  axes: ['opsz'],
});

export const metadata: Metadata = {
  title: {
    default: 'Elevated Landscapes & Construction — Wollongong & the Illawarra',
    template: '%s · Elevated Landscapes & Construction',
  },
  description:
    'A Wollongong landscape design, build and construction studio working across the Illawarra — from escarpment terraces to ocean-facing gardens.',
  openGraph: {
    title: 'Elevated Landscapes & Construction',
    description:
      'A Wollongong landscape design, build and construction studio working across the Illawarra — from escarpment terraces to ocean-facing gardens.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
