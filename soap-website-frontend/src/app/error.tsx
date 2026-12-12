'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { AlertTriangle, RotateCcw, Home } from 'lucide-react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Unhandled route error:', error);
  }, [error]);

  return (
    <div className="min-h-[70vh] bg-cream flex items-center justify-center px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-lg w-full bg-cream-light border border-soft-gray/60 rounded-extra p-8 sm:p-10 text-center shadow-subtle">
        <div className="w-14 h-14 mx-auto rounded-full bg-status-error/10 text-status-error flex items-center justify-center mb-5">
          <AlertTriangle className="w-7 h-7" aria-hidden="true" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-poppins font-bold text-charcoal mb-3">
          Something unexpected happened
        </h1>
        <p className="text-sm sm:text-base font-inter text-charcoal/70 leading-relaxed mb-7">
          We ran into a temporary issue loading this view. You can try again or head back to the storefront.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary text-cream font-poppins font-semibold text-sm px-6 py-3 rounded-large hover:bg-primary-dark transition-colors shadow-subtle"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Try Again</span>
          </button>
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white border border-soft-gray text-charcoal font-poppins font-semibold text-sm px-6 py-3 rounded-large hover:border-primary/50 hover:text-primary transition-colors"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            <span>Return Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
