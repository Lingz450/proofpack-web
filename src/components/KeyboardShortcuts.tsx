"use client";

import { useEffect, useState } from "react";

interface Shortcut {
  key: string;
  description: string;
  action?: () => void;
}

const shortcuts: Shortcut[] = [
  { key: "?", description: "Show/hide keyboard shortcuts" },
  { key: "/", description: "Focus search (when available)" },
  { key: "n", description: "Create new document" },
  { key: "p", description: "Create new pack" },
  { key: "g d", description: "Go to dashboard" },
  { key: "Esc", description: "Close modals/dialogs" },
];

export function KeyboardShortcuts() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      // Don't trigger shortcuts when typing in inputs
      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement ||
        event.target instanceof HTMLSelectElement
      ) {
        return;
      }

      // Toggle shortcuts panel with '?'
      if (event.key === "?" && !event.shiftKey && !event.ctrlKey && !event.metaKey) {
        event.preventDefault();
        setIsOpen((prev) => !prev);
        return;
      }

      // Close with Escape
      if (event.key === "Escape" && isOpen) {
        setIsOpen(false);
        return;
      }

      // Navigate to dashboard with 'g d'
      if (event.key === "g") {
        const nextKey = new Promise<string>((resolve) => {
          const handler = (e: KeyboardEvent) => {
            resolve(e.key);
            window.removeEventListener("keydown", handler);
          };
          window.addEventListener("keydown", handler);
          setTimeout(() => {
            window.removeEventListener("keydown", handler);
            resolve("");
          }, 1000);
        });

        nextKey.then((key) => {
          if (key === "d") {
            window.location.href = "/dashboard";
          }
        });
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [isOpen]);

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 left-4 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 bg-slate-900/80 text-slate-400 backdrop-blur-sm transition hover:bg-slate-800 hover:text-slate-200"
        title="Keyboard shortcuts (?)"
        aria-label="Show keyboard shortcuts"
      >
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"
          />
        </svg>
      </button>
    );
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm animate-fade-in"
        onClick={() => setIsOpen(false)}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
        <div
          className="relative w-full max-w-md rounded-xl border border-slate-700 bg-slate-900 p-6 shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-100">
              Keyboard Shortcuts
            </h2>
            <button
              onClick={() => setIsOpen(false)}
              className="rounded-md p-1 text-slate-400 transition hover:bg-slate-800 hover:text-slate-200"
              aria-label="Close"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Shortcuts list */}
          <div className="space-y-2">
            {shortcuts.map((shortcut, index) => (
              <div
                key={index}
                className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-950/40 p-3"
              >
                <span className="text-sm text-slate-300">{shortcut.description}</span>
                <kbd className="inline-flex items-center gap-1 rounded border border-slate-700 bg-slate-800 px-2 py-1 text-xs font-mono text-slate-200">
                  {shortcut.key.split(" ").map((k, i) => (
                    <span key={i}>
                      {k}
                      {i < shortcut.key.split(" ").length - 1 && (
                        <span className="mx-1 text-slate-500">then</span>
                      )}
                    </span>
                  ))}
                </kbd>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="mt-4 text-center text-xs text-slate-500">
            Press <kbd className="rounded border border-slate-700 bg-slate-800 px-1.5 py-0.5 font-mono">?</kbd> to toggle this panel
          </div>
        </div>
      </div>
    </>
  );
}

