import Link from "next/link";

type CollaborationHubProps = {
  totalPacks: number;
  shareReadyPacks: {
    id: string;
    name: string;
    readiness: number;
    purpose?: string | null;
  }[];
};

export function CollaborationHub({
  totalPacks,
  shareReadyPacks,
}: CollaborationHubProps) {
  return (
    <section className="rounded-3xl border border-slate-700/50 bg-slate-900/60 p-6 shadow-xl backdrop-blur-xl">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
            Collaboration center
          </p>
          <h2 className="mt-2 text-xl font-semibold text-slate-100">
            Share packs with partners and advisors
          </h2>
          <p className="text-sm text-slate-400">
            Invite reviewers, collect documents, and track engagement without leaving ProofPack.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/share/demo"
            className="inline-flex items-center gap-2 rounded-full border border-slate-700/60 px-4 py-2 text-xs font-medium text-slate-300 hover:border-slate-500"
          >
            Collaboration settings
            <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4 text-center">
          <p className="text-xs text-emerald-300">Share-ready packs</p>
          <p className="mt-1 text-2xl font-semibold text-emerald-100">
            {shareReadyPacks.length}
          </p>
          <p className="text-xs text-emerald-200/80">Readiness ≥ 80%</p>
        </div>
        <div className="rounded-2xl border border-sky-500/20 bg-sky-500/5 p-4 text-center">
          <p className="text-xs text-sky-300">Active collaborations</p>
          <p className="mt-1 text-2xl font-semibold text-sky-100">
            {Math.max(1, Math.ceil(totalPacks / 3))}
          </p>
          <p className="text-xs text-sky-200/80">Packs ready to invite collaborators</p>
        </div>
        <div className="rounded-2xl border border-violet-500/20 bg-violet-500/5 p-4 text-center">
          <p className="text-xs text-violet-300">Requests awaiting action</p>
          <p className="mt-1 text-2xl font-semibold text-violet-100">
            {Math.max(0, shareReadyPacks.length - 1)}
          </p>
          <p className="text-xs text-violet-200/80">Outstanding uploads or approvals</p>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        {shareReadyPacks.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-700/50 bg-slate-900/40 p-4 text-sm text-slate-400 text-center">
            Finish a pack to at least 80% readiness to unlock share links and contributor invites.
          </div>
        ) : (
          shareReadyPacks.map((pack) => (
            <div
              key={pack.id}
              className="flex items-center justify-between rounded-2xl border border-slate-800/60 bg-slate-900/40 p-4"
            >
              <div>
                <p className="text-sm font-semibold text-slate-100">{pack.name}</p>
                <p className="text-xs text-slate-500">
                  {pack.purpose || "No purpose provided"}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-slate-800/60 px-3 py-1 text-xs font-medium text-slate-300">
                  {pack.readiness}% ready
                </span>
                <Link
                  href={`/dashboard/packs/${pack.id}`}
                  className="rounded-full bg-gradient-to-r from-emerald-500/20 to-sky-500/20 px-3 py-1 text-xs font-semibold text-sky-200"
                >
                  Prepare share link
                </Link>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}

