import Link from 'next/link';
import { ArrowLeft, Leaf, Sparkles } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] bg-cream flex items-center justify-center px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-lg w-full bg-cream-light border border-soft-gray/60 rounded-extra p-8 sm:p-10 text-center shadow-subtle">
        <div className="w-14 h-14 mx-auto rounded-full bg-primary/10 text-primary flex items-center justify-center mb-5">
          <Leaf className="w-7 h-7" aria-hidden="true" />
        </div>
        <p className="text-xs font-poppins font-bold uppercase tracking-widest text-primary mb-2">
          404 • Page Not Found
        </p>
        <h1 className="text-2xl sm:text-3xl font-poppins font-bold text-charcoal mb-3">
          This botanical path wandered off
        </h1>
        <p className="text-sm sm:text-base font-inter text-charcoal/70 leading-relaxed mb-7">
          We couldn&apos;t find the page you were looking for. Explore our handcrafted cold-process bars or take the skin quiz to find your match.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/products"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary text-cream font-poppins font-semibold text-sm px-6 py-3 rounded-large hover:bg-primary-dark transition-colors shadow-subtle"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Browse All Soaps</span>
          </Link>
          <Link
            href="/quiz"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white border border-soft-gray text-charcoal font-poppins font-semibold text-sm px-6 py-3 rounded-large hover:border-primary/50 hover:text-primary transition-colors"
          >
            <Sparkles className="w-4 h-4 text-primary" aria-hidden="true" />
            <span>Take Skin Quiz</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
