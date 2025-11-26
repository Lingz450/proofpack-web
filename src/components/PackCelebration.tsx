"use client";

import { useEffect, useMemo, useState } from "react";
import { PartyPopper } from "lucide-react";

type PackCelebrationProps = {
  readyCount: number;
};

type ConfettiPiece = {
  id: number;
  color: string;
  x: string;
  delay: number;
};

const colors = ["#10b981", "#22d3ee", "#a855f7", "#f97316", "#f43f5e"];

export function PackCelebration({ readyCount }: PackCelebrationProps) {
  const [isCelebrating, setIsCelebrating] = useState(false);
  const [pieces, setPieces] = useState<ConfettiPiece[]>([]);

  const confettiPieces = useMemo(() => pieces, [pieces]);

  useEffect(() => {
    if (isCelebrating) {
      const nextPieces = Array.from({ length: 30 }, (_, index) => ({
        id: index,
        color: colors[index % colors.length],
        x: `${Math.random() * 100}%`,
        delay: Math.random() * 0.2,
      }));
      setPieces(nextPieces);

      const timeout = setTimeout(() => setIsCelebrating(false), 2000);
      return () => clearTimeout(timeout);
    }
  }, [isCelebrating]);

  if (readyCount === 0) {
    return null;
  }

  return (
    <div className="rounded-3xl border border-border/60 bg-card/60 p-6 shadow-2xl shadow-black/30 backdrop-blur-lg">
      {isCelebrating && (
        <div className="confetti-layer">
          {confettiPieces.map((piece) => (
            <span
              key={piece.id}
              className="confetti-piece"
              style={{
                backgroundColor: piece.color,
                left: piece.x,
                animationDelay: `${piece.delay}s`,
              }}
            />
          ))}
        </div>
      )}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
            Celebration
          </p>
          <h2 className="text-lg font-semibold text-foreground">
            {readyCount} pack{readyCount > 1 ? "s" : ""} ready to share
          </h2>
          <p className="text-sm text-muted-foreground">
            Fireworks for packs above 80% readiness.
          </p>
        </div>
        <button
          onClick={() => setIsCelebrating(true)}
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-violet-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-emerald-500/40 transition hover:shadow-violet-500/40"
        >
          <PartyPopper className="h-4 w-4" />
          Celebrate
        </button>
      </div>
    </div>
  );
}
