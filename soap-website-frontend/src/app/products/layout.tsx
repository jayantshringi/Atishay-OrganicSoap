import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: {
    default: 'Shop Organic Soaps | Atishay Organic Skincare',
    template: '%s | Atishay Organic Skincare',
  },
  description:
    'Browse handcrafted cold-process Ayurvedic soaps tailored for dry, acne-prone, sensitive, and dull skin.',
  openGraph: {
    title: 'Shop Organic Soaps | Atishay Organic',
    description:
      'Handcrafted cold-process Ayurvedic bars formulated with Aloe Vera, Haldi Neem, Sandalwood, and Kashmiri Kesar.',
    url: '/products',
    images: [{ url: '/images/hero-soap-banner.webp', alt: 'Atishay Organic handcrafted soap collection' }],
  },
};

export default function ProductsLayout({ children }: { children: ReactNode }) {
  return children;
}
