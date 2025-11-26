import Link from "next/link";

type OnboardingChecklistProps = {
  documentsCount: number;
  packsCount: number;
  linkedDocumentsCount: number;
  userTemplatesCount: number;
};

export function OnboardingChecklist({
  documentsCount,
  packsCount,
  linkedDocumentsCount,
  userTemplatesCount,
}: OnboardingChecklistProps) {
  const steps = [
    {
      title: "Upload your first document",
      description: "Bank statement, ID, diploma or any important file.",
      completed: documentsCount > 0,
      actionLabel: "Upload documents",
      actionHref: "#upload-documents",
      icon: (
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
        </svg>
      ),
    },
    {
      title: "Create your first pack",
      description: "Group documents for a visa, job, rental or loan.",
      completed: packsCount > 0,
      actionLabel: "Create pack",
      actionHref: "#pack-planner",
      icon: (
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
        </svg>
      ),
    },
    {
      title: "Link documents to requirements",
      description: "Show readiness by attaching documents to each checklist item.",
      completed: linkedDocumentsCount > 0,
      actionLabel: "Link documents",
      actionHref: "#pack-planner",
      icon: (
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
    },
    {
      title: "Save your first template",
      description: "Reuse a finished pack for future applications.",
      completed: userTemplatesCount > 0,
      actionLabel: "Save template",
      actionHref: "#pack-planner",
      icon: (
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h6l6 6v10a2 2 0 01-2 2H7a2 2 0 01-2-2V5z" />
        </svg>
      ),
    },
  ];

  const completedSteps = steps.filter((step) => step.completed).length;
  const progress = Math.round((completedSteps / steps.length) * 100);

  return (
    <section className="rounded-3xl border border-slate-700/30 bg-gradient-to-br from-slate-900/70 via-slate-900/50 to-slate-900/30 p-6 shadow-xl backdrop-blur-xl">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">
            Getting started
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-100">
            Finish your workspace setup
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Follow these steps to start sharing polished ProofPack bundles.
          </p>
        </div>
        <Link
          href="/help"
          className="inline-flex items-center gap-2 rounded-full border border-slate-700/60 px-4 py-2 text-xs font-medium text-slate-300 hover:border-slate-500"
        >
          Need help? View quick start guide
          <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>

      {/* Progress Bar */}
      <div className="mt-6">
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span>
            {completedSteps} of {steps.length} steps completed
          </span>
          <span>{progress}%</span>
        </div>
        <div className="mt-2 h-2 rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-sky-400 to-violet-400 transition-all"
            style={{ width: `${Math.max(progress, 6)}%` }}
          />
        </div>
      </div>

      {/* Steps */}
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {steps.map((step) => (
          <div
            key={step.title}
            className="flex items-start gap-3 rounded-2xl border border-slate-800/60 bg-slate-900/40 p-4"
          >
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                step.completed
                  ? "bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/30"
                  : "bg-slate-800/70 text-slate-400"
              }`}
            >
              {step.completed ? (
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              ) : (
                step.icon
              )}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-semibold text-slate-100">{step.title}</h3>
                {step.completed && (
                  <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-wider text-emerald-400">
                    Done
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs text-slate-400">{step.description}</p>
              {!step.completed && (
                <Link
                  href={step.actionHref}
                  className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-sky-400 hover:text-sky-300"
                >
                  {step.actionLabel}
                  <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

