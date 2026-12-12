import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: {
    default: 'Personalized Skin Quiz | Atishay Organic Skincare',
    template: '%s | Atishay Organic Skincare',
  },
  description:
    'Answer a quick 6-step skin profile quiz to discover the right cold-process Ayurvedic soap bar for your skin type and concerns.',
  openGraph: {
    title: 'Personalized Skin Quiz | Atishay Organic',
    description:
      'Find your ideal botanical soap bar in under two minutes based on skin type, sensitivity, and concerns.',
    url: '/quiz',
    images: [{ url: '/images/hero-soap-banner.webp', alt: 'Atishay Organic skin diagnostic quiz' }],
  },
};

export default function QuizLayout({ children }: { children: ReactNode }) {
  return children;
}
