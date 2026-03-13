/**
 * LoadingGrid — Celebrare-styled skeleton cards while photos fetch.
 */
export default function LoadingGrid() {
  return (
    <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: 12 }).map((_, i) => (
        <div
          key={i}
          className="bg-white rounded-2xl overflow-hidden border border-celebrare-border shadow-card"
          style={{ animationDelay: `${i * 60}ms` }}
        >
          {/* Image skeleton */}
          <div className="w-full aspect-[4/3] skeleton" />
          {/* Footer skeleton */}
          <div className="px-3.5 py-3 flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full skeleton flex-shrink-0" />
            <div className="flex-1 space-y-1.5">
              <div className="h-3 skeleton rounded-full w-3/4" />
              <div className="h-2.5 skeleton rounded-full w-1/2" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
