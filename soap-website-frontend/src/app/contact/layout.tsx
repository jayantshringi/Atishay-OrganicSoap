import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Get in touch with the Atishay Organic team for ingredient questions, custom orders, or skincare recommendations.',
  openGraph: {
    title: 'Contact Us | Atishay Organic',
    description:
      'Reach out to our botanical skincare team in Jaipur for orders and skincare guidance.',
    url: '/contact',
  },
};

export default function ContactLayout({ children }: { children: ReactNode }) {
  return children;
}
