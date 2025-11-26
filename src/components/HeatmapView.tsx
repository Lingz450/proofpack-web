type DocumentSummary = {
  id: string;
  title: string;
  validUntil?: Date | string | null;
};

type PackSummary = {
  id: string;
  name: string;
  targetSubmissionDate?: Date | string | null;
};

type HeatmapViewProps = {
  documents: DocumentSummary[];
  packs: PackSummary[];
};

const monthFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
});

export function HeatmapView({ documents, packs }: HeatmapViewProps) {
  const now = new Date();
  const months = Array.from({ length: 12 }, (_, index) => {
    const date = new Date(now.getFullYear(), now.getMonth() + index, 1);
    return date;
  });

  const monthKey = (date: Date) => `${date.getFullYear()}-${date.getMonth()}`;

  const docCounts = documents.reduce<Record<string, number>>((acc, doc) => {
    if (!doc.validUntil) return acc;
    const date = new Date(doc.validUntil as Date | string);
    if (date < now) return acc;
    const key = monthKey(new Date(date.getFullYear(), date.getMonth(), 1));
    acc[key] = (acc[key] ?? 0) + 1;
    return acc;
  }, {});

  const packCounts = packs.reduce<Record<string, number>>((acc, pack) => {
    if (!pack.targetSubmissionDate) return acc;
    const date = new Date(pack.targetSubmissionDate as Date | string);
    if (date < now) return acc;
    const key = monthKey(new Date(date.getFullYear(), date.getMonth(), 1));
    acc[key] = (acc[key] ?? 0) + 1;
    return acc;
  }, {});

  const totals = months.map((month) => {
    const key = monthKey(month);
    const docs = docCounts[key] ?? 0;
    const pack = packCounts[key] ?? 0;
    return {
      key,
      date: month,
      docs,
      pack,
      total: docs + pack,
    };
  });

  const maxValue = Math.max(...totals.map((t) => t.total), 1);

  return (
    <section className="rounded-2xl border border-border/60 bg-card/60 p-6 shadow-lg shadow-black/20 backdrop-blur-sm">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Heatmap</p>
          <h2 className="text-xl font-semibold text-foreground">Expirations & submissions by month</h2>
        </div>
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <span className="h-3 w-3 rounded-sm bg-sky-400/60" />
            <span>Documents</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="h-3 w-3 rounded-sm bg-emerald-400/60" />
            <span>Packs</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {totals.map((month) => {
          const docIntensity = month.docs / Math.max(maxValue, 1);
          const packIntensity = month.pack / Math.max(maxValue, 1);
          const stackedGradient = `linear-gradient(135deg, rgba(56,189,248,${docIntensity || 0.08}), rgba(16,185,129,${packIntensity || 0.08}))`;

          return (
            <div
              key={month.key}
              className="rounded-xl border border-border/60 bg-background/40 p-4 transition-shadow hover:shadow-lg hover:shadow-black/20"
              style={{ backgroundImage: stackedGradient }}
            >
              <p className="text-xs font-semibold text-muted-foreground">{monthFormatter.format(month.date)}</p>
              <div className="mt-3 text-3xl font-bold text-foreground">{month.total}</div>
              <div className="mt-2 flex gap-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-sky-300" /> {month.docs} docs
                </div>
                <div className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-emerald-300" /> {month.pack} packs
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 text-xs text-muted-foreground">
        Intensity increases with more expirations/submissions scheduled in a month.
      </div>
    </section>
  );
}
