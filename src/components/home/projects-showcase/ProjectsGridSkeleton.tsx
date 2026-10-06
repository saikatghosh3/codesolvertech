/**
 * Placeholder grid shown while the showcase data resolves.
 *
 * Deliberately a plain Server Component so the Suspense fallback stays
 * static HTML and matches the final responsive card layout.
 */
export default function ProjectsGridSkeleton() {
  return (
    <div className="mt-8 grid grid-cols-1 gap-6 md:mt-10 md:grid-cols-2 xl:grid-cols-3" aria-hidden="true">
      {Array.from({ length: 3 }).map((_, i) => (
        <div
          key={i}
          className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white dark:border-white/[0.08] dark:bg-[#080c17]"
        >
          <div className="aspect-[16/10] animate-pulse bg-slate-200 dark:bg-white/[0.05]" />
          <div className="space-y-3 p-5 sm:p-6">
            <div className="h-3 w-20 animate-pulse rounded bg-slate-200 dark:bg-white/[0.06]" />
            <div className="h-6 w-3/4 animate-pulse rounded bg-slate-200 dark:bg-white/[0.06]" />
            <div className="h-4 w-full animate-pulse rounded bg-slate-100 dark:bg-white/[0.04]" />
            <div className="h-4 w-5/6 animate-pulse rounded bg-slate-100 dark:bg-white/[0.04]" />
          </div>
        </div>
      ))}
    </div>
  );
}
