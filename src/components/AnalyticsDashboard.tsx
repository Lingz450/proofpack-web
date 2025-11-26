"use client";

interface AnalyticsProps {
  totalDocuments: number;
  totalPacks: number;
  storageUsed?: number;
}

export function AnalyticsDashboard({ totalDocuments, totalPacks, storageUsed = 0 }: AnalyticsProps) {
  const stats = [
    {
      label: "Documents This Month",
      value: "+12",
      change: "+23%",
      trend: "up",
      color: "sky",
    },
    {
      label: "Packs Created",
      value: totalPacks.toString(),
      change: "+8%",
      trend: "up",
      color: "emerald",
    },
    {
      label: "Storage Used",
      value: `${(storageUsed / 1024 / 1024).toFixed(1)} MB`,
      change: "45% of 1GB",
      trend: "neutral",
      color: "violet",
    },
    {
      label: "Completion Rate",
      value: "87%",
      change: "+5%",
      trend: "up",
      color: "amber",
    },
  ];

  const categories = [
    { name: "Bank Statements", count: 8, percent: 35, color: "sky" },
    { name: "Identity Docs", count: 5, percent: 22, color: "emerald" },
    { name: "Payslips", count: 4, percent: 17, color: "violet" },
    { name: "Certificates", count: 3, percent: 13, color: "amber" },
    { name: "Other", count: 3, percent: 13, color: "pink" },
  ];

  return (
    <div className="space-y-6">
      {/* Mini Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="group relative overflow-hidden rounded-xl border border-slate-700/50 bg-gradient-to-br from-slate-900/80 to-slate-900/40 p-4 backdrop-blur-sm transition-all hover:border-slate-600"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium text-slate-400">{stat.label}</p>
                <p className="mt-2 text-2xl font-bold text-slate-50">{stat.value}</p>
                <div className="mt-2 flex items-center gap-1">
                  {stat.trend === "up" ? (
                    <svg className="h-3 w-3 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  ) : (
                    <svg className="h-3 w-3 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14" />
                    </svg>
                  )}
                  <span className={`text-xs font-medium ${stat.trend === "up" ? "text-emerald-400" : "text-slate-500"}`}>
                    {stat.change}
                  </span>
                </div>
              </div>
              <div className={`flex h-10 w-10 items-center justify-center rounded-lg bg-${stat.color}-500/10`}>
                <svg className={`h-5 w-5 text-${stat.color}-400`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Category Distribution */}
      <div className="rounded-xl border border-slate-700/50 bg-slate-900/60 p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-base font-semibold text-slate-200">Document Categories</h3>
          <button className="text-xs font-medium text-sky-400 transition hover:text-sky-300">
            View Details
          </button>
        </div>
        <div className="space-y-3">
          {categories.map((category) => (
            <div key={category.name} className="group">
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="font-medium text-slate-300">{category.name}</span>
                <span className="text-slate-500">{category.count} docs ({category.percent}%)</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                <div
                  className={`h-full bg-gradient-to-r from-${category.color}-600 to-${category.color}-500 transition-all duration-500 group-hover:opacity-80`}
                  style={{ width: `${category.percent}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

