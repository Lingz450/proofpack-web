type ProgressRingsProps = {
  readiness: number;
  completionRate: number;
  freshnessRate: number;
};

function Ring({
  label,
  value,
  subtitle,
  accent,
}: {
  label: string;
  value: number;
  subtitle: string;
  accent: string;
}) {
  const radius = 70;
  const stroke = 10;
  const normalizedRadius = radius - stroke;
  const circumference = normalizedRadius * 2 * Math.PI;
  const progress = Math.max(0, Math.min(100, value));
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-4 rounded-2xl border border-border/60 bg-card/60 p-6 text-center shadow-lg shadow-black/20 backdrop-blur-sm">
      <div className="relative">
        <svg height={radius * 2} width={radius * 2}>
          <circle
            stroke="rgba(148,163,184,0.25)"
            fill="transparent"
            strokeWidth={stroke}
            strokeDasharray={`${circumference} ${circumference}`}
            strokeDashoffset={0}
            r={normalizedRadius}
            cx={radius}
            cy={radius}
          />
          <circle
            stroke={accent}
            fill="transparent"
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={`${circumference} ${circumference}`}
            strokeDashoffset={strokeDashoffset}
            r={normalizedRadius}
            cx={radius}
            cy={radius}
            className="animate-[pulse_3s_ease-in-out_infinite] transition-[stroke-dashoffset] duration-700"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-semibold text-foreground">{value}%</span>
          <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">{label}</span>
        </div>
      </div>
      <p className="text-sm text-muted-foreground">{subtitle}</p>
    </div>
  );
}

export function ProgressRings({ readiness, completionRate, freshnessRate }: ProgressRingsProps) {
  return (
    <section className="rounded-3xl border border-border/60 bg-gradient-to-br from-background/80 via-background to-card/70 p-6 shadow-2xl shadow-black/30 backdrop-blur-lg">
      <div className="mb-6 flex flex-col gap-1">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Health Pulse</p>
        <h2 className="text-xl font-semibold text-foreground">Pack readiness & freshness</h2>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Ring
          label="Readiness"
          value={readiness}
          subtitle="Average completion across all packs"
          accent="url(#readinessGradient)"
        />
        <Ring
          label="Complete"
          value={completionRate}
          subtitle="Packs ready to send (≥ 80%)"
          accent="url(#completionGradient)"
        />
        <Ring
          label="Fresh"
          value={freshnessRate}
          subtitle="Documents updated within 30 days"
          accent="url(#freshGradient)"
        />
      </div>

      {/* Gradients definitions */}
      <svg width="0" height="0">
        <defs>
          <linearGradient id="readinessGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>
          <linearGradient id="completionGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#34d399" />
          </linearGradient>
          <linearGradient id="freshGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#fb7185" />
          </linearGradient>
        </defs>
      </svg>
    </section>
  );
}
