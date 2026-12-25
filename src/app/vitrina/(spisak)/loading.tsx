/**
 * Само за списъка — затова е в своя група „(spisak)“. Екран за зареждане над страниците на отделна група или
 * дейност изпраща код 200, преди да се знае дали ги има, и несъществуваща страница спира да връща 404.
 */
export default function ShowcaseLoading() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12" aria-busy="true" aria-label="Зареждане на витрината">
      <div className="max-w-3xl space-y-3">
        <div className="h-4 w-48 animate-pulse rounded-md bg-slate-200" />
        <div className="h-10 w-80 max-w-full animate-pulse rounded-xl bg-slate-200" />
        <div className="h-5 w-full max-w-xl animate-pulse rounded-md bg-slate-100" />
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="h-40 w-full animate-pulse rounded-xl bg-slate-100" />
            <div className="mt-4 h-4 w-28 animate-pulse rounded bg-slate-200" />
            <div className="mt-2 h-6 w-3/4 animate-pulse rounded bg-slate-200" />
            <div className="mt-2 h-4 w-full animate-pulse rounded bg-slate-100" />
          </div>
        ))}
      </div>
    </main>
  );
}
