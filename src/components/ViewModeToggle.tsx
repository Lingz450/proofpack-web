"use client";

import { useState } from "react";

export type ViewMode = "grid" | "list" | "timeline" | "kanban";

interface ViewModeToggleProps {
  onViewChange?: (mode: ViewMode) => void;
}

export function ViewModeToggle({ onViewChange }: ViewModeToggleProps) {
  const [activeView, setActiveView] = useState<ViewMode>("grid");

  const handleViewChange = (mode: ViewMode) => {
    setActiveView(mode);
    onViewChange?.(mode);
  };

  const views = [
    {
      mode: "grid" as ViewMode,
      icon: (
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
        </svg>
      ),
      label: "Grid",
    },
    {
      mode: "list" as ViewMode,
      icon: (
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      ),
      label: "List",
    },
    {
      mode: "timeline" as ViewMode,
      icon: (
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      label: "Timeline",
    },
    {
      mode: "kanban" as ViewMode,
      icon: (
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
        </svg>
      ),
      label: "Kanban",
    },
  ];

  return (
    <div className="flex items-center gap-2">
      <span className="text-xs font-medium text-slate-400">View:</span>
      <div className="flex rounded-lg border border-slate-700/50 bg-slate-900/40 p-1">
        {views.map((view) => (
          <button
            key={view.mode}
            onClick={() => handleViewChange(view.mode)}
            className={`group relative flex items-center gap-2 rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
              activeView === view.mode
                ? "bg-sky-500/20 text-sky-400 shadow-sm"
                : "text-slate-400 hover:bg-slate-800/60 hover:text-slate-300"
            }`}
            title={view.label}
          >
            {view.icon}
            <span className="hidden sm:inline">{view.label}</span>
            
            {/* Active indicator */}
            {activeView === view.mode && (
              <span className="absolute inset-x-0 -bottom-1 mx-auto h-0.5 w-8 rounded-full bg-sky-500" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

