import LoadingSignal from "@/components/LoadingSignal";

// Placeholders shown by the routes' loading.tsx files while TMDB data loads.
// Sizes follow MovieCard (h-56, 400px from lg) and the page layouts.

const block = "animate-pulse rounded-sm bg-gray-300 dark:bg-gray-700/60";

export function MovieCardSkeleton() {
  return <div className={`${block} h-56 w-[398px] max-w-[85vw] flex-shrink-0`} />;
}

export function MovieRowSkeleton({ title = true }: { title?: boolean }) {
  return (
    <div>
      {title && <div className={`${block} mx-10 my-2 h-6 w-32`} />}
      <div className="flex space-x-4 overflow-hidden px-5 py-5 lg:px-10">
        {Array.from({ length: 4 }, (_, index) => (
          <MovieCardSkeleton key={index} />
        ))}
      </div>
    </div>
  );
}

export function ResultsSkeleton() {
  return (
    <div className="mx-auto max-w-7xl" aria-busy="true" aria-live="polite">
      <LoadingSignal />
      <span className="sr-only">Loading results…</span>
      <div className="mt-32 flex flex-col space-y-4">
        <div className={`${block} mx-10 h-14 w-2/3 max-w-xl`} />
        <div className={`${block} mx-10 h-6 w-32`} />
        <div className="flex flex-col space-y-12 px-5 py-5 lg:px-10">
          {Array.from({ length: 3 }, (_, index) => (
            <div
              key={index}
              className="flex flex-col items-center space-y-5 lg:flex-row lg:space-x-5 lg:space-y-0"
            >
              <MovieCardSkeleton />
              <div className="w-full max-w-2xl space-y-3">
                <div className={`${block} h-5 w-1/2`} />
                <div className={`${block} h-4 w-full`} />
                <div className={`${block} h-4 w-5/6`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function HomeSkeleton() {
  return (
    <main aria-busy="true" aria-live="polite">
      <LoadingSignal />
      <span className="sr-only">Loading movies…</span>
      <div className={`${block} aspect-video max-h-[80vh] w-full rounded-none lg:-mt-40`} />
      <div className="flex flex-col space-y-2 xl:-mt-48">
        <MovieRowSkeleton />
        <MovieRowSkeleton />
      </div>
    </main>
  );
}
