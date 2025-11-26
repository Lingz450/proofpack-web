"use client";

import { useState } from "react";
import Link from "next/link";

export function QuickActions() {
  const [isOpen, setIsOpen] = useState(false);

  const actions = [
    {
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
        </svg>
      ),
      label: "Upload Document",
      description: "Add files to vault",
      color: "sky",
      shortcut: "U",
    },
    {
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      ),
      label: "Create Pack",
      description: "New document pack",
      color: "emerald",
      shortcut: "P",
    },
    {
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      ),
      label: "Duplicate Pack",
      description: "Clone existing pack",
      color: "violet",
      shortcut: "D",
    },
    {
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
        </svg>
      ),
      label: "Export All",
      description: "Download everything",
      color: "amber",
      shortcut: "E",
    },
    {
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
        </svg>
      ),
      label: "Share Pack",
      description: "Generate share link",
      color: "pink",
      shortcut: "S",
    },
    {
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
        </svg>
      ),
      label: "View Digest",
      description: "Weekly summary",
      color: "cyan",
      shortcut: "W",
    },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Quick Actions Menu */}
      {isOpen && (
        <div className="mb-4 w-80 animate-fade-in rounded-xl border border-slate-700/50 bg-slate-900/95 p-4 shadow-2xl backdrop-blur-xl">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-200">Quick Actions</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="rounded-md p-1 text-slate-400 transition hover:bg-slate-800 hover:text-slate-200"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div className="space-y-1">
            {actions.map((action) => (
              <button
                key={action.label}
                className={`group flex w-full items-center gap-3 rounded-lg border border-transparent p-3 text-left transition-all hover:border-${action.color}-500/30 hover:bg-${action.color}-500/10`}
              >
                <div className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-${action.color}-500/10 text-${action.color}-400 transition-transform group-hover:scale-110`}>
                  {action.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-slate-200">{action.label}</div>
                  <div className="text-xs text-slate-500">{action.description}</div>
                </div>
                <kbd className="rounded bg-slate-800 px-2 py-1 text-xs font-mono text-slate-400">
                  {action.shortcut}
                </kbd>
              </button>
            ))}
          </div>

          <div className="mt-3 border-t border-slate-700/50 pt-3 text-center text-xs text-slate-500">
            Press <kbd className="rounded bg-slate-800 px-1.5 py-0.5 font-mono">?</kbd> for all shortcuts
          </div>
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-sky-600 to-sky-500 shadow-lg shadow-sky-500/30 transition-all hover:scale-110 hover:shadow-xl hover:shadow-sky-500/40"
        title="Quick Actions"
      >
        <svg
          className={`h-6 w-6 text-white transition-transform ${isOpen ? "rotate-45" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 4v16m8-8H4"
          />
        </svg>
        
        {/* Pulse effect */}
        <div className="absolute inset-0 animate-ping rounded-full bg-sky-500 opacity-20" />
      </button>
    </div>
  );
}

