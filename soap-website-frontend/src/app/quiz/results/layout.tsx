import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Your Soap Recommendations',
  description:
    'Personalized cold-process Ayurvedic soap matches based on your skin profile, botanical preferences, and sensitivities.',
  openGraph: {
    title: 'Your Soap Recommendations | Atishay Organic',
    description:
      'See the handcrafted organic soaps recommended specifically for your skin profile.',
    url: '/quiz/results',
  },
};

export default function QuizResultsLayout({ children }: { children: ReactNode }) {
  return children;
}
