import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Shopping Cart',
  description:
    'Review your selected handcrafted Ayurvedic soaps, update quantities, and proceed to checkout.',
  openGraph: {
    title: 'Shopping Cart | Atishay Organic',
    description: 'Your selected Atishay Organic botanical soap bars.',
    url: '/cart',
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function CartLayout({ children }: { children: ReactNode }) {
  return children;
}
