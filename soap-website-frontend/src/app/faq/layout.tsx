import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description:
    'Find answers about our 6-week cold-process soap curing, Ayurvedic botanicals, sensitive skin suitability, and shipping across India.',
  openGraph: {
    title: 'FAQ | Atishay Organic',
    description:
      'Everything you need to know about cold-process soap care, ingredients, shipping, and returns.',
    url: '/faq',
  },
};

export default function FaqLayout({ children }: { children: ReactNode }) {
  return children;
}
