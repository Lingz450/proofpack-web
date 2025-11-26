type DocumentSummary = {
  id: string;
  title: string;
  issuer?: string | null;
  validUntil?: Date | string | null;
};

type PackSummary = {
  id: string;
  name: string;
  purpose?: string | null;
  targetSubmissionDate?: Date | string | null;
  readiness?: number | null;
};

type TimelineViewProps = {
  documents: DocumentSummary[];
  packs: PackSummary[];
};

type TimelineEvent = {
  id: string;
  date: Date;
  title: string;
  subtitle: string;
  type: "document" | "pack";
};

const monthFormatter = new Intl.DateTimeFormat("en-US", {
  month: "long",
  year: "numeric",
});

const dayFormatter = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  day: "numeric",
});

export function TimelineView({ documents, packs }: TimelineViewProps) {
  const now = new Date();
  const upcomingDocs: TimelineEvent[] = documents
    .filter((doc) => doc.validUntil)
    .map((doc) => ({
      id: `doc-${doc.id}`,
      date: new Date(doc.validUntil as string | Date),
      title: doc.title,
      subtitle: doc.issuer ? `Expires · ${doc.issuer}` : "Document expiry",
      type: "document" as const,
    }))
    .filter((event) => event.date >= now);

  const upcomingPacks: TimelineEvent[] = packs
    .filter((pack) => pack.targetSubmissionDate)
    .map((pack) => ({
      id: `pack-${pack.id}`,
      date: new Date(pack.targetSubmissionDate as string | Date),
      title: pack.name,
      subtitle: pack.purpose ? `Submit · ${pack.purpose}` : "Pack deadline",
      type: "pack" as const,
    }))
    .filter((event) => event.date >= now);

  const events = [...upcomingDocs, ...upcomingPacks]
    .sort((a, b) => a.date.getTime() - b.date.getTime())
    .slice(0, 10);

  const grouped = events.reduce<Record<string, TimelineEvent[]>>((acc, event) => {
    const key = monthFormatter.format(event.date);
    acc[key] = acc[key] ? [...acc[key], event] : [event];
    return acc;
  }, {});

  return (
    <section className="rounded-2xl border border-border/60 bg-card/60 p-6 shadow-lg shadow-black/20 backdrop-blur-sm">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Timeline</p>
          <h2 className="text-xl font-semibold text-foreground">Upcoming deadlines & expiries</h2>
        </div>
        <div className="rounded-full border border-border/60 px-3 py-1 text-xs text-muted-foreground">
          Next 10 events
        </div>
      </div>

      {events.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border/60 bg-background/40 p-6 text-center text-sm text-muted-foreground">
          <p>No upcoming deadlines yet.</p>
          <p>Add target dates or document expiries to populate this view.</p>
        </div>
      ) : (
        <div className="space-y-8">
          {Object.entries(grouped).map(([month, monthEvents]) => (
            <div key={month} className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-border/60 to-transparent" />
                <span className="text-sm font-semibold text-muted-foreground">{month}</span>
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-border/60 to-transparent" />
              </div>

              <div className="space-y-3">
                {monthEvents.map((event) => (
                  <div
                    key={event.id}
                    className="group flex items-center gap-4 rounded-xl border border-border/60 bg-background/60 p-4 transition-colors hover:border-border"
                  >
                    <div className="flex flex-col items-center">
                      <div className="rounded-full bg-secondary/60 px-3 py-1 text-xs font-semibold text-muted-foreground">
                        {dayFormatter.format(event.date)}
                      </div>
                      <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
                        {event.date.getFullYear()}
                      </span>
                    </div>

                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">{event.title}</p>
                      <p className="text-xs text-muted-foreground">{event.subtitle}</p>
                    </div>

                    <div
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        event.type === "document"
                          ? "bg-sky-500/10 text-sky-300"
                          : "bg-emerald-500/10 text-emerald-300"
                      }`}
                    >
                      {event.type === "document" ? "Document" : "Pack"}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
