import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Pure Botanical Ingredients',
  description:
    'Explore the certified organic cold-pressed oils, medicinal herbs, and natural clays behind every Atishay Organic soap bar.',
  openGraph: {
    title: 'Pure Botanical Ingredients | Atishay Organic',
    description:
      'Discover wild aloe vera, lakadong turmeric, Mysore sandalwood, and Kashmiri saffron used in our cold-process soaps.',
    url: '/ingredients',
    images: [{ url: '/images/turmeric-haldi.webp', alt: 'Natural botanical soap ingredients' }],
  },
};

export default function IngredientsLayout({ children }: { children: ReactNode }) {
  return children;
}
