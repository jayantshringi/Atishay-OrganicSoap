'use client';

import { Suspense, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  Award,
  ArrowRight,
  Check,
  Leaf,
  RotateCcw,
  ShieldAlert,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { quizAPI } from '@/services/api';
import { useCart } from '@/context/CartContext';
import { useGsapContext, revealOnLoad } from '@/lib/gsap';
import SoapPreview from '@/components/SoapPreview';
import ProductCard from '@/components/ProductCard';
import PriceTag from '@/components/PriceTag';
import Rating from '@/components/Rating';
import Spinner from '@/components/Spinner';

interface QuizProduct {
  id: string;
  slug?: string;
  name: string;
  category?: string;
  rating?: number;
  price: number;
  shortDescription?: string;
  description?: string;
  ingredients?: string[];
  image?: string;
  compareAtPrice?: number | null;
  skinType?: string;
  numReviews?: number;
}

interface QuizResultData {
  matchedProduct: QuizProduct | null;
  recommendedProducts?: QuizProduct[];
  needsCustomFormulation?: boolean;
  recommendationNote?: string;
  skinProfile?: {
    skinType?: string;
    concerns?: string[];
    allergens?: string[];
    rationale?: string;
  };
}

function QuizResultsContent() {
  const searchParams = useSearchParams();
  const { addToCart } = useCart();

  const skinType = searchParams.get('skinType') || 'combination';
  const concern = searchParams.get('concern') || 'radiance';
  const texture = searchParams.get('texture') || 'soft';
  const aroma = searchParams.get('aroma') || 'saffron';
  const allergensParam = searchParams.get('allergens') || 'none';
  const allergens = allergensParam
    .split(',')
    .map((a) => a.trim())
    .filter(Boolean);

  const [result, setResult] = useState<QuizResultData | null>(null);
  const [loading, setLoading] = useState(true);
  const [addedToCart, setAddedToCart] = useState(false);

  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;

    async function loadResults() {
      setLoading(true);
      try {
        const res = await quizAPI.evaluate({
          skinType,
          concerns: [concern],
          allergens,
          texture,
          aroma,
        });
        if (active && res?.data) {
          setResult(res.data as QuizResultData);
        }
      } catch (err) {
        console.error('Failed to evaluate quiz results:', err);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadResults();
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [skinType, concern, texture, aroma, allergensParam]);

  useGsapContext(
    pageRef,
    () => {
      if (!loading && result) {
        revealOnLoad('[data-qr-block]', {
          y: 20,
          stagger: 0.08,
          duration: 0.5,
        });
      }
    },
    [loading, result]
  );

  const handleAddPrimary = () => {
    if (!result?.matchedProduct) return;
    addToCart(result.matchedProduct, 1, { skinType, texture, aroma });
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('atishay:cart-add'));
    }
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Spinner size="lg" text="Preparing your bespoke prescription..." />
      </div>
    );
  }

  const matched = result?.matchedProduct ?? null;
  const alternatives = (result?.recommendedProducts ?? []).filter(
    (p) => !matched || p.id !== matched.id
  );
  const filteredAllergens = allergens.filter((a) => a !== 'none');

  return (
    <div ref={pageRef} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12">
      {/* Header */}
      <div data-qr-block className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-secondary-dark font-poppins font-bold text-xs uppercase tracking-wider bg-secondary/15 px-3 py-1 rounded-full border border-secondary/30 inline-flex items-center gap-1.5">
          <Award className="w-3.5 h-3.5" aria-hidden="true" />
          Prescription Matched
        </span>
        <h1 className="text-2xl sm:text-4xl font-poppins font-extrabold text-charcoal">
          Your Tailored Ayurvedic Recommendations
        </h1>
        <p className="text-xs sm:text-sm text-charcoal-light font-inter leading-relaxed">
          {result?.recommendationNote ||
            'Handpicked formulations aligned to your skin balance and allergen exclusions.'}
        </p>
      </div>

      {/* Primary Match Card */}
      {matched ? (
        <section
          data-qr-block
          aria-labelledby="primary-match-heading"
          className="bg-white rounded-extra p-6 sm:p-10 border border-primary/15 shadow-large grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <SoapPreview
              answers={{
                skinType,
                texturePreference: texture,
                mainConcern: concern,
                allergies: filteredAllergens,
              }}
            />
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-poppins font-bold uppercase tracking-wider bg-primary/15 text-primary px-2.5 py-0.5 rounded-full">
                  Best Match • {matched.category} Care
                </span>
                <span className="text-[10px] font-poppins font-semibold uppercase tracking-wider bg-cream text-charcoal px-2.5 py-0.5 rounded-full border border-cream-dark capitalize">
                  {skinType} Skin • {texture} Bar
                </span>
              </div>

              <h2 id="primary-match-heading" className="text-2xl sm:text-3xl font-poppins font-bold text-charcoal">
                {matched.name}
              </h2>
              <Rating value={matched.rating || 4.9} size="sm" showNumber />
            </div>

            <p className="text-xs sm:text-sm text-charcoal-light font-inter leading-relaxed">
              {matched.description || matched.shortDescription}
            </p>

            {result?.skinProfile?.rationale && (
              <div className="p-3.5 rounded-xl bg-primary/5 border border-primary/15 text-xs font-inter text-charcoal">
                <strong className="font-poppins text-primary">Why this works: </strong>
                {result.skinProfile.rationale}
              </div>
            )}

            <div className="space-y-2">
              <h3 className="text-xs font-poppins font-bold text-charcoal flex items-center gap-1.5">
                <Leaf className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                <span>Pure Botanical Actives</span>
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {(matched.ingredients || []).map((ing) => (
                  <span
                    key={ing}
                    className="text-[11px] font-inter bg-cream/60 px-2.5 py-1 rounded-md border border-cream-dark text-charcoal"
                  >
                    {ing}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-cream-dark flex flex-wrap items-center justify-between gap-4">
              <PriceTag price={matched.price} compareAtPrice={matched.compareAtPrice} size="lg" />

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href={`/products/${matched.slug || matched.id}`}
                  className="px-4 py-3 rounded-large border border-primary/20 text-xs font-poppins font-bold text-charcoal hover:bg-cream transition"
                >
                  View Full Details
                </Link>

                <button
                  type="button"
                  onClick={handleAddPrimary}
                  className={`flex items-center gap-2 px-6 py-3 rounded-large font-poppins font-bold text-xs transition-all shadow-subtle active:scale-95 ${
                    addedToCart
                      ? 'bg-status-success text-white'
                      : 'bg-primary text-cream hover:bg-primary-hover'
                  }`}
                >
                  {addedToCart ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>Added to Cart!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                      <span>Add to Cart (COD)</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section
          data-qr-block
          className="bg-secondary/10 border border-secondary/30 rounded-extra p-8 text-center space-y-4 max-w-2xl mx-auto"
        >
          <ShieldAlert className="w-10 h-10 text-secondary-dark mx-auto" aria-hidden="true" />
          <h2 className="font-poppins font-bold text-xl text-charcoal">
            Custom Allergen-Free Batch Recommended
          </h2>
          <p className="text-xs sm:text-sm text-charcoal-light font-inter leading-relaxed">
            Your indicated sensitivities overlap with our pre-made catalog bars. Use our 6-step bespoke formulator to craft a 100% allergen-free soap bar tailored to your skin.
          </p>
          <Link
            href="/questionnaire"
            className="inline-flex items-center gap-2 bg-primary text-cream px-6 py-3 rounded-large font-poppins font-bold text-xs hover:bg-primary-hover transition shadow-medium"
          >
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span>Open Custom Formulator</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </section>
      )}

      {/* Complementary Safe Alternatives */}
      {alternatives.length > 0 && (
        <section data-qr-block aria-labelledby="alternatives-heading" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <h2 id="alternatives-heading" className="text-xl sm:text-2xl font-poppins font-bold text-charcoal">
                Also Safe &amp; Recommended For You
              </h2>
              <p className="text-xs sm:text-sm text-charcoal-light font-inter">
                Other handcrafted botanical bars compatible with your allergen profile.
              </p>
            </div>
            <Link
              href="/products"
              className="text-xs font-poppins font-bold text-primary hover:underline inline-flex items-center gap-1"
            >
              <span>Browse Full Catalog</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {alternatives.map((prod) => (
              <ProductCard key={prod.id || prod.slug} product={prod} />
            ))}
          </div>
        </section>
      )}

      {/* Footer Actions */}
      <div data-qr-block className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6 border-t border-cream-dark">
        <Link
          href="/quiz"
          className="inline-flex items-center gap-1.5 text-xs font-poppins font-bold text-charcoal hover:text-primary px-4 py-2"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>Retake Skin Diagnostic</span>
        </Link>

        <Link
          href="/cart"
          className="inline-flex items-center gap-2 bg-secondary text-charcoal px-6 py-2.5 rounded-large font-poppins font-bold text-xs hover:bg-secondary-hover transition shadow-subtle"
        >
          <span>Proceed to Cart &amp; Checkout</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

export default function QuizResultsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] flex items-center justify-center">
          <Spinner size="lg" text="Loading recommendations..." />
        </div>
      }
    >
      <QuizResultsContent />
    </Suspense>
  );
}
