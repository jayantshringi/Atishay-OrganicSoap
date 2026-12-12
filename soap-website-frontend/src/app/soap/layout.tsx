import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Custom Soap Formulator',
  description:
    'Customize your own Ayurvedic botanical soap bar by choosing base oils, active herbs, scent intensity, and exfoliation.',
  openGraph: {
    title: 'Custom Soap Formulator | Atishay Organic',
    description:
      'Design a bespoke cold-process soap blend matched to your skin needs.',
    url: '/soap',
    images: [{ url: '/images/aloe-vera.webp', alt: 'Custom organic soap ingredients' }],
  },
};

export default function SoapLayout({ children }: { children: ReactNode }) {
  return children;
}
