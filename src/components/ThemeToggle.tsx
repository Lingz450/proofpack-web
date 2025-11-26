"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div className="h-10 w-10 rounded-full border border-border/60 bg-secondary/50" />
    );
  }

  const isMinimal = theme === "minimal";

  return (
    <button
      type="button"
      onClick={() => setTheme(isMinimal ? "dark" : "minimal")}
      className="group flex items-center gap-2 rounded-full border border-border/60 bg-background/60 px-3 py-2 text-xs font-semibold text-muted-foreground transition hover:border-border hover:text-foreground"
    >
      {isMinimal ? (
        <>
          <Moon className="h-4 w-4 text-slate-500" />
          <span>Neo Neon</span>
        </>
      ) : (
        <>
          <Sun className="h-4 w-4 text-amber-300" />
          <span>Minimal</span>
        </>
      )}
    </button>
  );
}
