/**
 * Loading placeholder shaped like the real `MenuItemCard` (same aspect-ratio
 * image block, same text-line proportions, same price/button row) instead of
 * one flat pulsing rectangle — so the grid doesn't "jump" in size once real
 * data replaces the skeleton, and it reads as "menu items are about to
 * appear here" rather than a generic loading blob.
 */
export function MenuItemCardSkeleton() {
  return (
    <div className="flex animate-pulse flex-col overflow-hidden rounded-2xl border border-border bg-surface">
      <div className="aspect-4/3 w-full bg-background" />
      <div className="flex flex-1 flex-col gap-2 p-2.5">
        <div className="h-3.5 w-3/4 rounded-full bg-background" />
        <div className="h-3 w-full rounded-full bg-background" />
        <div className="mt-1 flex items-center justify-between">
          <div className="h-4 w-12 rounded-full bg-background" />
          <div className="h-7 w-7 rounded-full bg-background" />
        </div>
      </div>
    </div>
  );
}

export function MenuGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: count }).map((_, index) => (
        <MenuItemCardSkeleton key={index} />
      ))}
    </div>
  );
}
