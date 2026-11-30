export default function GroupsLoading() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-12" aria-busy="true" aria-label="Зареждане на групите">
      <div className="space-y-3">
        <div className="h-4 w-44 animate-pulse rounded-md bg-slate-200" />
        <div className="h-10 w-64 animate-pulse rounded-xl bg-slate-200" />
        <div className="h-5 w-full max-w-xl animate-pulse rounded-md bg-slate-100" />
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="h-6 w-48 animate-pulse rounded bg-slate-200" />
            <div className="mt-2 h-4 w-56 animate-pulse rounded bg-slate-100" />
          </div>
        ))}
      </div>
    </main>
  );
}
