// src/app/layout.jsx

import { headers } from 'next/headers';
import { Poppins, Inter, Lora } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { AuthProvider } from '@/context/AuthContext';
import { CartProvider } from '@/context/CartContext';
import SmoothScrollProvider from '@/components/motion/SmoothScrollProvider';
import PageTransition from '@/components/motion/PageTransition';
import '../styles/globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const lora = Lora({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-lora',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://atishayorganic.in';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Atishay | Personalized Ayurvedic & Organic Soap Storefront',
    template: '%s | Atishay Organic Skincare',
  },
  description: 'Handcrafted organic melt-and-pour glycerine soaps tailored to individual skin types, sensitivities, and botanical preferences. Cash on Delivery across India.',
  keywords: 'ayurvedic soap, organic skincare, personalized soap, handmade soap India, haldi soap, aloe vera, chandan, kesar',
  openGraph: {
    title: 'Atishay | Bespoke Organic Skincare Crafted Just For You',
    description: 'Answer 5 questions. Receive clinically tailored organic glycerine soap bars with pure Haldi, Aloe, Chandan, and Kesar.',
    type: 'website',
    siteName: 'Atishay Organic Skincare',
    images: [
      {
        url: '/images/hero-soap-banner.webp',
        width: 1024,
        height: 682,
        alt: 'Atishay Organic Soaps',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Atishay | Personalized Ayurvedic & Organic Soap',
    description: 'Handcrafted organic glycerine soaps tailored to your skin profile.',
    images: ['/images/hero-soap-banner.webp'],
  },
  icons: {
    icon: '/images/logo.png',
    apple: '/images/logo.png',
  },
};

export default function RootLayout({ children }) {
  const nonce = headers().get('x-nonce') || undefined;

  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable} ${lora.variable}`} data-csp-nonce={nonce ? 'enabled' : undefined}>
      <body className="font-inter bg-cream text-charcoal min-h-screen flex flex-col justify-between antialiased selection:bg-primary/20 selection:text-primary">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-primary focus:text-cream focus:px-4 focus:py-2 focus:rounded-large focus:font-poppins focus:font-bold focus:text-xs focus:shadow-medium"
        >
          Skip to main content
        </a>
        <AuthProvider>
          <CartProvider>
            <SmoothScrollProvider>
              <Header />
              <main id="main-content" className="flex-grow">
                <PageTransition>{children}</PageTransition>
              </main>
              <Footer />
            </SmoothScrollProvider>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
