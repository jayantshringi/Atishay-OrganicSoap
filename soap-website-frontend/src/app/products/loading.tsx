import ProductCardSkeleton from '@/components/ProductCardSkeleton';

export default function ProductsLoading() {
  return (
    <div className="min-h-screen bg-cream py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 space-y-3 animate-pulse">
          <div className="h-4 w-28 rounded bg-soft-gray/60" />
          <div className="h-9 w-64 rounded bg-soft-gray/75" />
          <div className="h-4 w-96 max-w-full rounded bg-soft-gray/55" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, index) => (
            <ProductCardSkeleton key={index} />
          ))}
        </div>
      </div>
    </div>
  );
}
