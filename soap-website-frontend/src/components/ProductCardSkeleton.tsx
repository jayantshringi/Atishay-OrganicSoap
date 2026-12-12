export default function ProductCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="bg-cream-light rounded-large border border-soft-gray/50 overflow-hidden shadow-subtle flex flex-col animate-pulse"
    >
      <div className="aspect-[4/3] w-full bg-soft-gray/60" />
      <div className="p-5 flex-grow flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="h-3 w-16 rounded-full bg-soft-gray/70" />
          <div className="h-3 w-12 rounded-full bg-soft-gray/60" />
        </div>
        <div className="h-5 w-4/5 rounded bg-soft-gray/75" />
        <div className="h-3.5 w-full rounded bg-soft-gray/55" />
        <div className="h-3.5 w-2/3 rounded bg-soft-gray/55" />
        <div className="mt-auto pt-3 flex items-center justify-between gap-3">
          <div className="h-5 w-16 rounded bg-soft-gray/75" />
          <div className="h-9 w-28 rounded-large bg-soft-gray/75" />
        </div>
      </div>
    </div>
  );
}
