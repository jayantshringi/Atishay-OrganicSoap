import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Checkout',
  description:
    'Complete your Atishay Organic order with secure shipping details and cash-on-delivery across India.',
  openGraph: {
    title: 'Checkout | Atishay Organic',
    description: 'Secure checkout for your Atishay Organic order.',
    url: '/checkout',
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function CheckoutLayout({ children }: { children: ReactNode }) {
  return children;
}
