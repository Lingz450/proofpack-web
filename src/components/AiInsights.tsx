type ExpiringDocument = {
  id: string;
  title: string;
  daysRemaining: number;
};

type LowReadinessPack = {
  id: string;
  name: string;
  readiness: number;
  purpose?: string | null;
};

type AiInsightsProps = {
  unlinkedDocuments: number;
  expiringDocuments: ExpiringDocument[];
  lowReadinessPacks: LowReadinessPack[];
  hasTemplates: boolean;
  totalPacks: number;
};

export function AiInsights({
  unlinkedDocuments,
  expiringDocuments,
  lowReadinessPacks,
  hasTemplates,
  totalPacks,
}: AiInsightsProps) {
  const insights = [
    {
      title: "Link documents to packs",
      detail:
        unlinkedDocuments === 1
          ? "1 document is not used in any pack yet"
          : `${unlinkedDocuments} documents are not used in any pack yet`,
      impact: "High impact",
      badgeColor: "bg-emerald-500/10 text-emerald-400",
      iconColor: "text-emerald-400",
      show: unlinkedDocuments > 0,
      action: "Review documents",
    },
    {
      title: "Monitor upcoming expirations",
      detail:
        expiringDocuments.length === 0
          ? ""
          : expiringDocuments.length === 1
            ? `"${expiringDocuments[0].title}" expires in ${expiringDocuments[0].daysRemaining} days`
            : `${expiringDocuments.length} documents expire within 45 days`,
      impact: "Time sensitive",
      badgeColor: "bg-amber-500/10 text-amber-400",
      iconColor: "text-amber-400",
      show: expiringDocuments.length > 0,
      action: "Renew documents",
    },
    {
      title: "Raise pack readiness",
      detail:
        lowReadinessPacks.length === 0
          ? ""
          : `"${lowReadinessPacks[0].name}" is ${lowReadinessPacks[0].readiness}% complete`,
      impact: "Opportunity",
      badgeColor: "bg-sky-500/10 text-sky-400",
      iconColor: "text-sky-400",
      show: lowReadinessPacks.length > 0,
      action: "Review pack checklist",
    },
    {
      title: "Save a template",
      detail: "Your best packs can become reusable templates for future applications.",
      impact: "Efficiency",
      badgeColor: "bg-violet-500/10 text-violet-400",
      iconColor: "text-violet-400",
      show: totalPacks > 0 && !hasTemplates,
      action: "Save current pack",
    },
  ];

  const visibleInsights = insights.filter((insight) => insight.show);

  return (
    <section className="rounded-3xl border border-slate-700/50 bg-gradient-to-br from-slate-900/70 via-slate-900/50 to-slate-900/30 p-6 shadow-xl backdrop-blur-xl">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
            ProofPack Copilot
          </p>
          <h2 className="mt-2 text-xl font-semibold text-slate-100">Suggested focus areas</h2>
          <p className="text-sm text-slate-400">
            Heuristics based on your current vault data
          </p>
        </div>
        <div className="rounded-full bg-slate-800/60 px-3 py-1 text-xs font-medium text-slate-400">
          {visibleInsights.length} active suggestions
        </div>
      </div>

      <div className="mt-6 space-y-4">
        {visibleInsights.length === 0 ? (
          <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-6 text-center text-sm text-emerald-200">
            Everything looks great. ProofPack will highlight new opportunities here once more data comes in.
          </div>
        ) : (
          visibleInsights.map((insight) => (
            <div
              key={insight.title}
              className="flex items-start gap-4 rounded-2xl border border-slate-800/60 bg-slate-900/50 p-4"
            >
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl bg-slate-800/80 ${insight.iconColor}`}
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5h2m-1 6v4m9 5H4a2 2 0 01-2-2V7a2 2 0 012-2h3.172a2 2 0 001.414-.586l1.828-1.828A2 2 0 0111.828 2h.344a2 2 0 011.414.586l1.828 1.828A2 2 0 0016.828 5H20a2 2 0 012 2v11a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <p className="text-sm font-semibold text-slate-100">{insight.title}</p>
                  <span className={`rounded-full px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-wider ${insight.badgeColor}`}>
                    {insight.impact}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-400">{insight.detail}</p>
                <button className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-sky-400 hover:text-sky-300">
                  {insight.action}
                  <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}

