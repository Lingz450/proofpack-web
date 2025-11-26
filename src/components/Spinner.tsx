export interface SpinnerProps {
  size?: "sm" | "md" | "lg" | "xl";
  color?: "sky" | "emerald" | "violet" | "slate";
  className?: string;
}

export function Spinner({ size = "md", color = "sky", className = "" }: SpinnerProps) {
  const sizes = {
    sm: "h-4 w-4 border-2",
    md: "h-6 w-6 border-2",
    lg: "h-8 w-8 border-3",
    xl: "h-12 w-12 border-4",
  };

  const colors = {
    sky: "border-sky-200 border-t-sky-600",
    emerald: "border-emerald-200 border-t-emerald-600",
    violet: "border-violet-200 border-t-violet-600",
    slate: "border-slate-200 border-t-slate-600",
  };

  return (
    <div
      className={`animate-spin rounded-full ${sizes[size]} ${colors[color]} ${className}`}
      role="status"
      aria-label="Loading"
    >
      <span className="sr-only">Loading...</span>
    </div>
  );
}

export function LoadingOverlay({ message = "Loading..." }: { message?: string }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-4 rounded-xl border border-slate-700 bg-slate-900 p-8 shadow-2xl">
        <Spinner size="lg" color="sky" />
        <p className="text-sm font-medium text-slate-300">{message}</p>
      </div>
    </div>
  );
}

export function InlineLoader({ text = "Loading..." }: { text?: string }) {
  return (
    <div className="flex items-center gap-3 text-sm text-slate-400">
      <Spinner size="sm" color="slate" />
      <span>{text}</span>
    </div>
  );
}

