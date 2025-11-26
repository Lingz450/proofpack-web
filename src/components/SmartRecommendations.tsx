export function SmartRecommendations() {
  const recommendations = [
    {
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: "Complete Canada Visa Pack",
      description: "You're 80% done! Add 2 more documents",
      action: "Complete Now",
      color: "emerald",
      priority: "high",
    },
    {
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      ),
      title: "Passport Expiring Soon",
      description: "Renew before March 2025 to avoid issues",
      action: "Set Reminder",
      color: "amber",
      priority: "medium",
    },
    {
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      title: "Create Apartment Pack",
      description: "Based on your documents, this template fits perfectly",
      action: "Create Pack",
      color: "sky",
      priority: "low",
    },
    {
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
        </svg>
      ),
      title: "Back Up Your Documents",
      description: "Last backup was 7 days ago",
      action: "Backup Now",
      color: "violet",
      priority: "medium",
    },
  ];

  return (
    <div className="space-y-4 rounded-xl border border-slate-700/50 bg-slate-900/60 p-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500/20 to-pink-500/20">
            <svg className="h-4 w-4 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <h3 className="text-base font-semibold text-slate-200">Smart Suggestions</h3>
        </div>
        <span className="rounded-full bg-violet-500/10 px-2.5 py-1 text-xs font-semibold text-violet-400 ring-1 ring-violet-500/20">
          AI-Powered
        </span>
      </div>

      <div className="space-y-3">
        {recommendations.map((rec, index) => (
          <div
            key={index}
            className={`group relative overflow-hidden rounded-lg border transition-all hover:border-${rec.color}-500/30 ${
              rec.priority === "high"
                ? "border-emerald-500/20 bg-emerald-500/5"
                : "border-slate-700/50 bg-slate-800/40"
            }`}
          >
            <div className="flex items-start gap-3 p-4">
              <div className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-${rec.color}-500/10 text-${rec.color}-400`}>
                {rec.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-semibold text-slate-200">{rec.title}</h4>
                  {rec.priority === "high" && (
                    <span className="flex-shrink-0 rounded-full bg-red-500/10 px-2 py-0.5 text-xs font-medium text-red-400 ring-1 ring-red-500/20">
                      Urgent
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm text-slate-400">{rec.description}</p>
                <button className={`mt-3 inline-flex items-center gap-1.5 rounded-lg bg-${rec.color}-500/10 px-3 py-1.5 text-xs font-medium text-${rec.color}-400 transition hover:bg-${rec.color}-500/20`}>
                  {rec.action}
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full rounded-lg border border-slate-700/50 bg-slate-800/40 p-3 text-center text-sm font-medium text-slate-300 transition hover:bg-slate-800">
        View All Suggestions ({recommendations.length})
      </button>
    </div>
  );
}

