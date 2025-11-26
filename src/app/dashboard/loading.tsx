export default function DashboardLoading() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10">
        {/* Header skeleton */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-2">
            <div className="skeleton h-8 w-48 rounded-md" />
            <div className="skeleton h-4 w-72 rounded-md" />
          </div>
          <div className="space-y-2 text-right">
            <div className="skeleton ml-auto h-3 w-32 rounded-md" />
            <div className="skeleton ml-auto h-4 w-40 rounded-md" />
          </div>
        </div>

        {/* Stats cards skeleton */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((key) => (
            <div
              key={key}
              className="animate-fade-in rounded-xl border border-slate-800 bg-slate-900/60 p-4"
            >
              <div className="skeleton h-3 w-24 rounded-md" />
              <div className="skeleton mt-3 h-10 w-20 rounded-md" />
            </div>
          ))}
        </section>

        {/* Main content skeleton */}
        <section className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1.4fr)]">
          {/* Left column - Documents */}
          <div className="space-y-4 animate-slide-in">
            <div className="skeleton h-5 w-32 rounded-md" />
            
            {/* Upload form skeleton */}
            <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
              <div className="skeleton h-4 w-full rounded-md" />
              <div className="skeleton h-10 w-full rounded-md" />
              <div className="skeleton h-4 w-3/4 rounded-md" />
              <div className="skeleton h-10 w-32 rounded-md" />
            </div>

            {/* Documents list skeleton */}
            <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
              <div className="skeleton h-5 w-40 rounded-md" />
              <div className="space-y-2">
                {[0, 1, 2].map((key) => (
                  <div key={key} className="skeleton h-24 w-full rounded-md" />
                ))}
              </div>
            </div>
          </div>

          {/* Right column - Packs */}
          <div className="space-y-4 animate-slide-in" style={{ animationDelay: '100ms' }}>
            <div className="skeleton h-5 w-24 rounded-md" />
            
            {/* Create pack form skeleton */}
            <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
              <div className="skeleton h-4 w-20 rounded-md" />
              <div className="skeleton h-10 w-full rounded-md" />
              <div className="skeleton h-4 w-28 rounded-md" />
              <div className="skeleton h-16 w-full rounded-md" />
              <div className="skeleton h-10 w-32 rounded-md" />
            </div>

            {/* Packs list skeleton */}
            <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
              <div className="skeleton h-5 w-32 rounded-md" />
              <div className="space-y-2">
                {[0, 1].map((key) => (
                  <div key={key} className="skeleton h-20 w-full rounded-md" />
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

