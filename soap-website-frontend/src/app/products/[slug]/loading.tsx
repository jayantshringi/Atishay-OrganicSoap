export default function ProductDetailLoading() {
  return (
    <div className="min-h-screen bg-cream py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto animate-pulse">
        <div className="h-4 w-36 rounded bg-soft-gray/60 mb-8" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
          <div className="space-y-4">
            <div className="aspect-square w-full rounded-extra bg-soft-gray/65" />
            <div className="flex gap-3">
              <div className="w-20 h-20 rounded-large bg-soft-gray/60" />
              <div className="w-20 h-20 rounded-large bg-soft-gray/60" />
            </div>
          </div>
          <div className="space-y-5">
            <div className="h-5 w-32 rounded-full bg-soft-gray/65" />
            <div className="h-10 w-5/6 rounded bg-soft-gray/75" />
            <div className="h-4 w-48 rounded bg-soft-gray/60" />
            <div className="h-8 w-28 rounded bg-soft-gray/75" />
            <div className="space-y-2.5 pt-2">
              <div className="h-4 w-full rounded bg-soft-gray/55" />
              <div className="h-4 w-11/12 rounded bg-soft-gray/55" />
              <div className="h-4 w-4/5 rounded bg-soft-gray/55" />
            </div>
            <div className="flex gap-4 pt-4">
              <div className="h-12 w-32 rounded-large bg-soft-gray/70" />
              <div className="h-12 flex-1 rounded-large bg-soft-gray/75" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
