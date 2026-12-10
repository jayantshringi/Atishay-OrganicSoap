// src/app/products/page.jsx

'use client';

import { useState, useEffect, useCallback, useRef, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Search, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import Spinner from '@/components/Spinner';
import EmptyState from '@/components/EmptyState';
import { productsAPI } from '@/services/api';
import { useGsapContext, revealOnLoad } from '@/lib/gsap';

const CATEGORIES = [
  { id: 'all', label: 'All Soaps' },
  { id: 'hydration', label: 'Aloe Vera Hydration' },
  { id: 'acne', label: 'Haldi Neem Anti-Acne' },
  { id: 'sensitive', label: 'Chandan Sensitive' },
  { id: 'radiance', label: 'Kesar Radiance' },
];

const SKIN_TYPES = [
  { value: 'all', label: 'All Skin Types' },
  { value: 'dry', label: 'Dry Skin' },
  { value: 'oily', label: 'Oily / Acne-Prone' },
  { value: 'sensitive', label: 'Sensitive Skin' },
  { value: 'combination', label: 'Combination' },
];

const PRICE_RANGES = [
  { value: 'all', label: 'All Prices', min: '', max: '' },
  { value: 'under-400', label: 'Under ₹400', min: '', max: '399' },
  { value: '400-450', label: '₹400 – ₹450', min: '400', max: '450' },
  { value: 'above-450', label: 'Above ₹450', min: '451', max: '' },
];

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured / Newest' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
];

function ProductsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentCategory = searchParams.get('category') || 'all';
  const currentSkinType = searchParams.get('skinType') || 'all';
  const currentPrice = searchParams.get('price') || 'all';
  const currentSort = searchParams.get('sort') || 'featured';
  const currentSearch = searchParams.get('search') || '';

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchInput, setSearchInput] = useState(currentSearch);
  const gridRef = useRef(null);

  useGsapContext(
    gridRef,
    () => {
      if (!loading && products.length > 0) {
        revealOnLoad('[data-product-card]', {
          y: 20,
          stagger: 0.07,
          duration: 0.5,
        });
      }
    },
    [loading, products]
  );

  // Sync state with URL
  const updateUrlParams = useCallback(
    (params) => {
      const urlParams = new URLSearchParams(searchParams.toString());
      Object.entries(params).forEach(([key, value]) => {
        if (!value || value === 'all' || value === 'featured') {
          urlParams.delete(key);
        } else {
          urlParams.set(key, value);
        }
      });
      const qs = urlParams.toString();
      router.push(qs ? `/products?${qs}` : '/products', { scroll: false });
    },
    [router, searchParams]
  );

  // Debounced search input
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchInput !== currentSearch) {
        updateUrlParams({ search: searchInput });
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [searchInput, currentSearch, updateUrlParams]);

  // Fetch products whenever filters or search query change
  useEffect(() => {
    async function fetchFilteredProducts() {
      setLoading(true);
      try {
        const range = PRICE_RANGES.find((r) => r.value === currentPrice) || PRICE_RANGES[0];
        const res = await productsAPI.getAll({
          category: currentCategory,
          skinType: currentSkinType,
          minPrice: range.min || undefined,
          maxPrice: range.max || undefined,
          sort: currentSort,
          search: currentSearch,
        });
        setProducts(res?.data?.products || []);
      } catch (err) {
        console.error('Failed to load products:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchFilteredProducts();
  }, [currentCategory, currentSkinType, currentPrice, currentSort, currentSearch]);

  const clearFilters = () => {
    setSearchInput('');
    router.push('/products');
  };

  const hasActiveFilters =
    currentCategory !== 'all' ||
    currentSkinType !== 'all' ||
    currentPrice !== 'all' ||
    Boolean(currentSearch);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10">
      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-secondary-dark font-poppins font-bold uppercase tracking-wider text-xs bg-secondary/15 px-3 py-1 rounded-full border border-secondary/30 inline-flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
          Ayurvedic Botanical Formulations
        </span>
        <h1 className="text-3xl sm:text-5xl font-poppins font-extrabold text-charcoal">
          Pure Organic Soap Collection
        </h1>
        <p className="text-charcoal-light text-sm sm:text-base font-inter">
          Cold-crafted with 100% vegetable glycerine, raw botanical extracts, and essential oils. Zero sulfates, parabens, or harsh detergents.
        </p>
      </div>

      {/* Filter and Control Bar */}
      <div className="bg-white rounded-extra p-4 sm:p-6 border border-primary/15 shadow-subtle space-y-4">
        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-none" role="group" aria-label="Filter by category">
          {CATEGORIES.map((cat) => {
            const isActive = currentCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => updateUrlParams({ category: cat.id })}
                className={`px-4 py-2 rounded-large text-xs font-poppins font-bold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-primary text-cream shadow-subtle'
                    : 'bg-cream text-charcoal hover:bg-cream-dark/60'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Search, Skin Type, Price & Sort Row */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 pt-3 border-t border-cream-dark">
          {/* Search Box */}
          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-charcoal-light absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              type="text"
              aria-label="Search soaps by ingredient or name"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search by ingredient or name..."
              className="w-full pl-9 pr-8 py-2 text-xs font-inter rounded-large bg-cream/50 border border-primary/20 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-charcoal placeholder:text-charcoal-muted"
            />
            {searchInput && (
              <button
                type="button"
                aria-label="Clear search query"
                onClick={() => setSearchInput('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-charcoal-light hover:text-charcoal"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Skin Type, Price & Sort Controls */}
          <div className="flex flex-wrap items-center justify-between lg:justify-end gap-2.5 sm:gap-3">
            <select
              aria-label="Filter by skin type"
              value={currentSkinType}
              onChange={(e) => updateUrlParams({ skinType: e.target.value })}
              className="bg-cream/50 border border-primary/20 rounded-large px-3 py-1.5 text-xs font-poppins font-semibold text-charcoal focus:outline-none focus:border-primary"
            >
              {SKIN_TYPES.map((st) => (
                <option key={st.value} value={st.value}>
                  {st.label}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by price range"
              value={currentPrice}
              onChange={(e) => updateUrlParams({ price: e.target.value })}
              className="bg-cream/50 border border-primary/20 rounded-large px-3 py-1.5 text-xs font-poppins font-semibold text-charcoal focus:outline-none focus:border-primary"
            >
              {PRICE_RANGES.map((pr) => (
                <option key={pr.value} value={pr.value}>
                  {pr.label}
                </option>
              ))}
            </select>

            <div className="flex items-center gap-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5 text-charcoal-light" aria-hidden="true" />
              <select
                aria-label="Sort products"
                value={currentSort}
                onChange={(e) => updateUrlParams({ sort: e.target.value })}
                className="bg-cream/50 border border-primary/20 rounded-large px-3 py-1.5 text-xs font-poppins font-semibold text-charcoal focus:outline-none focus:border-primary"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <span className="text-xs font-inter text-charcoal-light pl-1">
              <strong>{products.length}</strong> {products.length === 1 ? 'item' : 'items'}
            </span>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-xs font-poppins font-bold text-primary hover:underline px-1.5"
              >
                Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Product Grid Area */}
      {loading ? (
        <Spinner size="lg" text="Loading Soaps Catalog..." />
      ) : products.length === 0 ? (
        <EmptyState
          title="No Soaps Match Your Filters"
          description="Try clearing your search query or adjusting the skin type and price filters."
          actionText="Reset All Filters"
          actionHref={null}
          onAction={clearFilters}
        />
      ) : (
        <div
          ref={gridRef}
          className={`grid gap-6 sm:gap-8 ${
            products.length <= 2
              ? 'grid-cols-1 sm:grid-cols-2 max-w-3xl mx-auto'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
          }`}
        >
          {products.map((product) => (
            <div key={product.id || product.slug} data-product-card>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] flex items-center justify-center">
          <Spinner size="lg" text="Loading catalog..." />
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}
