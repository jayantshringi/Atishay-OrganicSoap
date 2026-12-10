'use client';

import { useRef, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { useGsapContext } from '@/lib/gsap';

interface PageTransitionProps {
  children: ReactNode;
}

/**
 * Subtle route transition animating only opacity and y-transform on navigation.
 */
export default function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname();
  const containerRef = useRef<HTMLDivElement>(null);

  useGsapContext(
    containerRef,
    ({ gsap, reducedMotion }) => {
      if (!containerRef.current) return;
      if (reducedMotion) {
        gsap.set(containerRef.current, { opacity: 1, y: 0 });
        return;
      }

      gsap.fromTo(
        containerRef.current,
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.35,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }
      );
    },
    [pathname]
  );

  return (
    <div ref={containerRef} className="w-full">
      {children}
    </div>
  );
}
