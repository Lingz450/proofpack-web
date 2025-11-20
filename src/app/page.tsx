import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-10 text-slate-50">
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-8 text-center sm:items-start sm:text-left">
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-400">
            ProofPack
          </p>
          <h1 className="text-3xl font-semibold leading-tight sm:text-4xl">
            Your “evidence locker” for real life.
          </h1>
          <p className="text-sm text-slate-300 sm:text-base">
            Centralize bank statements, payslips, IDs, certificates and more
            into smart packs you can export in one click for visas, jobs,
            apartments and loans.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center rounded-full bg-sky-600 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-sky-500"
          >
            Open dashboard
          </Link>
          <p className="text-xs text-slate-500 sm:self-center">
            No real auth yet – using a demo workspace so you can focus on flows
            first.
          </p>
        </div>
      </div>
    </main>
  );
}
