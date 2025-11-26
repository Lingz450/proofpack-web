"use client";

import { useState } from "react";

export function DocumentPreview() {
  const [isOpen, setIsOpen] = useState(false);

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed right-6 top-1/2 z-40 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-l-xl border-y border-l border-slate-700/50 bg-slate-900/95 text-slate-400 shadow-lg backdrop-blur-xl transition-all hover:w-16 hover:bg-slate-800 hover:text-slate-200"
        title="Quick Preview"
      >
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
      </button>
    );
  }

  return (
    <div className="fixed inset-y-0 right-0 z-50 flex w-full max-w-2xl animate-slide-in sm:w-96 md:w-[32rem]">
      {/* Backdrop */}
      <div
        className="absolute inset-0 -left-full bg-black/40 backdrop-blur-sm"
        onClick={() => setIsOpen(false)}
      />

      {/* Panel */}
      <div className="relative ml-auto flex h-full w-full flex-col border-l border-slate-700/50 bg-slate-900/98 shadow-2xl backdrop-blur-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-700/50 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sky-500/10">
              <svg className="h-5 w-5 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-slate-200">Quick Preview</h3>
              <p className="text-xs text-slate-500">View without leaving page</p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-800 hover:text-slate-200"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Document Info */}
          <div className="mb-6 space-y-4">
            <div>
              <h4 className="text-lg font-semibold text-slate-100">Bank Statement - May 2024</h4>
              <p className="mt-1 text-sm text-slate-400">GTBank • Uploaded 2 days ago</p>
            </div>

            {/* Metadata */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-slate-800/40 p-3">
                <p className="text-xs text-slate-500">File Size</p>
                <p className="mt-1 font-semibold text-slate-200">2.4 MB</p>
              </div>
              <div className="rounded-lg bg-slate-800/40 p-3">
                <p className="text-xs text-slate-500">Format</p>
                <p className="mt-1 font-semibold text-slate-200">PDF</p>
              </div>
              <div className="rounded-lg bg-slate-800/40 p-3">
                <p className="text-xs text-slate-500">Category</p>
                <p className="mt-1 font-semibold text-slate-200">Bank Statement</p>
              </div>
              <div className="rounded-lg bg-slate-800/40 p-3">
                <p className="text-xs text-slate-500">Used in</p>
                <p className="mt-1 font-semibold text-slate-200">2 Packs</p>
              </div>
            </div>

            {/* Tags */}
            <div>
              <p className="mb-2 text-xs font-medium text-slate-400">Tags</p>
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-400 ring-1 ring-sky-500/20">
                  Financial
                </span>
                <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400 ring-1 ring-emerald-500/20">
                  Verified
                </span>
              </div>
            </div>
          </div>

          {/* Preview Area */}
          <div className="mb-6 overflow-hidden rounded-xl border border-slate-700/50 bg-slate-950/50">
            <div className="flex aspect-[3/4] items-center justify-center bg-gradient-to-br from-slate-800/40 to-slate-900/40 p-8">
              <div className="text-center">
                <svg className="mx-auto mb-4 h-16 w-16 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <p className="text-sm text-slate-500">Document Preview</p>
                <p className="mt-1 text-xs text-slate-600">Click "View Full" to see complete document</p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-2">
            <button className="flex w-full items-center gap-3 rounded-lg border border-slate-700/50 bg-slate-800/40 p-3 text-left transition hover:bg-slate-800">
              <svg className="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              <span className="text-sm font-medium text-slate-200">View Full Document</span>
            </button>
            <button className="flex w-full items-center gap-3 rounded-lg border border-slate-700/50 bg-slate-800/40 p-3 text-left transition hover:bg-slate-800">
              <svg className="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              <span className="text-sm font-medium text-slate-200">Download</span>
            </button>
            <button className="flex w-full items-center gap-3 rounded-lg border border-slate-700/50 bg-slate-800/40 p-3 text-left transition hover:bg-slate-800">
              <svg className="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
              <span className="text-sm font-medium text-slate-200">Share</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

