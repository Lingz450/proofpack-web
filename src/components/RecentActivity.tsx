export function RecentActivity() {
  const activities = [
    {
      type: "upload",
      title: "Document uploaded",
      description: "Bank statement - May 2024",
      time: "2 minutes ago",
      icon: (
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
        </svg>
      ),
      color: "sky",
    },
    {
      type: "pack",
      title: "Pack created",
      description: "Canada Study Visa",
      time: "1 hour ago",
      icon: (
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      ),
      color: "emerald",
    },
    {
      type: "share",
      title: "Pack shared",
      description: "UK Work Visa with hr@company.com",
      time: "3 hours ago",
      icon: (
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
        </svg>
      ),
      color: "violet",
    },
    {
      type: "export",
      title: "Pack exported",
      description: "Downloaded as ProofPack_Visa.zip",
      time: "Yesterday",
      icon: (
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
        </svg>
      ),
      color: "amber",
    },
  ];

  return (
    <div className="space-y-4 rounded-xl border border-slate-700/50 bg-slate-900/60 p-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <svg className="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3 className="text-base font-semibold text-slate-200">Recent Activity</h3>
        </div>
        <button className="text-xs font-medium text-sky-400 transition hover:text-sky-300">
          View all
        </button>
      </div>

      <div className="space-y-3">
        {activities.map((activity, index) => (
          <div
            key={index}
            className="group flex items-start gap-3 rounded-lg border border-transparent p-3 transition hover:border-slate-700/50 hover:bg-slate-800/40"
          >
            <div className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-${activity.color}-500/10 text-${activity.color}-400`}>
              {activity.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-slate-200">{activity.title}</p>
              <p className="mt-0.5 text-sm text-slate-400">{activity.description}</p>
              <p className="mt-1 text-xs text-slate-500">{activity.time}</p>
            </div>
            <button className="opacity-0 rounded-md p-1 text-slate-400 transition hover:bg-slate-800 hover:text-slate-200 group-hover:opacity-100">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
              </svg>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

