"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export function SearchBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Open search with Cmd+K or Ctrl+K
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen(true);
      }
      // Close with Escape
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/dashboard?search=${encodeURIComponent(query)}`);
      setIsOpen(false);
    }
  };

  return (
    <>
      {/* Search Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="group flex w-full items-center gap-3 rounded-lg border border-slate-700/50 bg-slate-900/40 px-4 py-2.5 text-sm text-slate-400 transition-all hover:border-slate-600 hover:bg-slate-900/60 sm:w-64"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <span>Search documents...</span>
        <kbd className="ml-auto rounded bg-slate-800 px-2 py-0.5 text-xs font-mono text-slate-500">
          ⌘K
        </kbd>
      </button>

      {/* Search Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-20">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />

          {/* Search Panel */}
          <div className="relative w-full max-w-2xl animate-fade-in rounded-xl border border-slate-700/50 bg-slate-900/95 shadow-2xl backdrop-blur-xl">
            <form onSubmit={handleSearch}>
              <div className="flex items-center gap-3 border-b border-slate-700/50 p-4">
                <svg className="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search documents, packs, or templates..."
                  className="flex-1 bg-transparent text-lg text-slate-100 placeholder:text-slate-500 focus:outline-none"
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="rounded-md p-1 text-slate-400 transition hover:bg-slate-800 hover:text-slate-200"
                >
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Quick Filters */}
              <div className="flex flex-wrap gap-2 border-b border-slate-700/50 p-4">
                {["Documents", "Packs", "Bank Statements", "Recent", "Shared"].map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    className="rounded-full bg-slate-800/60 px-3 py-1 text-xs font-medium text-slate-300 transition hover:bg-slate-800"
                  >
                    {filter}
                  </button>
                ))}
              </div>

              {/* Results/Suggestions */}
              <div className="max-h-96 overflow-y-auto p-2">
                {query ? (
                  <div className="p-8 text-center text-sm text-slate-500">
                    <svg className="mx-auto mb-3 h-12 w-12 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    Press Enter to search for &quot;{query}&quot;
                  </div>
                ) : (
                  <div className="space-y-1 p-2">
                    <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Recent Searches
                    </div>
                    {["Bank statements 2024", "Passport", "Canada visa"].map((item) => (
                      <button
                        key={item}
                        type="button"
                        className="flex w-full items-center gap-3 rounded-lg p-3 text-left transition hover:bg-slate-800/60"
                      >
                        <svg className="h-4 w-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="text-sm text-slate-300">{item}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

