export default function Loading() {
  return (
    <div className="flex items-center justify-center h-screen">
      <div
        role="status"
        aria-live="polite"
        className="flex flex-col items-center gap-4"
      >
        <div className="relative">
          <div className="motion-reduce:animate-none animate-spin rounded-full h-28 w-28 p-1 bg-linear-to-r from-amber-400 via-amber-300 to-amber-100">
            <div className="bg-white dark:bg-neutral-900 rounded-full h-full w-full flex items-center justify-center shadow-inner">
              <div className="h-4 w-4 bg-amber-500 rounded-full animate-pulse motion-reduce:animate-none" />
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2" aria-hidden>
          <span className="sr-only">正在加载…</span>
          <span
            className="h-2 w-2 bg-amber-500 rounded-full animate-pulse motion-reduce:animate-none"
            style={{ animationDelay: "0s" }}
          />
          <span
            className="h-2 w-2 bg-amber-500 rounded-full animate-pulse motion-reduce:animate-none"
            style={{ animationDelay: "150ms" }}
          />
          <span
            className="h-2 w-2 bg-amber-500 rounded-full animate-pulse motion-reduce:animate-none"
            style={{ animationDelay: "300ms" }}
          />
        </div>

        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          加载中，请稍候…
        </p>
      </div>
    </div>
  );
}
