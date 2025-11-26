export default function PackLoading() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <div className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-10">
        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-2">
            <div className="h-3 w-24 rounded-md bg-slate-800" />
            <div className="h-6 w-52 rounded-md bg-slate-800" />
            <div className="h-4 w-60 rounded-md bg-slate-900" />
          </div>
          <div className="space-y-2 text-right">
            <div className="ml-auto h-6 w-32 rounded-full bg-slate-900" />
            <div className="ml-auto h-8 w-28 rounded-full bg-slate-800" />
          </div>
        </header>
        <section className="grid gap-6 lg:grid-cols-[minmax(0,1.8fr)_minmax(0,1.2fr)]">
          <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <div className="h-4 w-24 rounded-md bg-slate-800" />
            <ul className="mt-2 space-y-3">
              {[0, 1, 2].map((key) => (
                <li
                  key={key}
                  className="h-16 w-full rounded-md border border-slate-800 bg-slate-950/40"
                />
              ))}
            </ul>
          </div>
          <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <div className="h-4 w-24 rounded-md bg-slate-800" />
            <div className="h-10 w-full rounded-md bg-slate-950/40" />
            <div className="h-10 w-full rounded-md bg-slate-950/40" />
          </div>
        </section>
      </div>
    </main>
  );
}

