type Version = {
  id: string;
  createdAt: Date | string;
  extractedText: string | null;
};

type DocumentWithVersions = {
  id: string;
  title: string;
  versions: Version[];
};

type DocumentDiffViewProps = {
  documents: DocumentWithVersions[];
};

type DiffSnippet = {
  prevSnippet: string;
  currSnippet: string;
};

function formatDate(date: Date | string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
  }).format(new Date(date));
}

function extractDiffSnippet(prev: string, curr: string): DiffSnippet | null {
  if (!prev && !curr) return null;
  if (prev === curr) return null;

  const maxPreview = 60;

  let start = 0;
  while (
    start < prev.length &&
    start < curr.length &&
    prev[start] === curr[start]
  ) {
    start++;
  }

  let endPrev = prev.length - 1;
  let endCurr = curr.length - 1;
  while (
    endPrev >= start &&
    endCurr >= start &&
    prev[endPrev] === curr[endCurr]
  ) {
    endPrev--;
    endCurr--;
  }

  const prevDiff = prev.slice(start, endPrev + 1) || "(none)";
  const currDiff = curr.slice(start, endCurr + 1) || "(none)";

  const prevSnippet = `${prev.slice(Math.max(0, start - 20), start)}${prevDiff}`.slice(
    -maxPreview,
  );
  const currSnippet = `${curr.slice(Math.max(0, start - 20), start)}${currDiff}`.slice(
    -maxPreview,
  );

  return { prevSnippet, currSnippet };
}

export function DocumentDiffView({ documents }: DocumentDiffViewProps) {
  const docsWithTwoVersions = documents
    .filter((doc) => doc.versions && doc.versions.length >= 2)
    .map((doc) => {
      const [current, previous] = doc.versions;
      return {
        ...doc,
        current,
        previous,
        diff:
          current?.extractedText && previous?.extractedText
            ? extractDiffSnippet(previous.extractedText, current.extractedText)
            : null,
      };
    })
    .filter((doc) => doc.diff)
    .slice(0, 3);

  if (docsWithTwoVersions.length === 0) {
    return null;
  }

  return (
    <section className="rounded-3xl border border-border/60 bg-card/60 p-6 shadow-2xl shadow-black/30 backdrop-blur-lg">
      <div className="mb-6 flex flex-col gap-1">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
          Version Intelligence
        </p>
        <h2 className="text-xl font-semibold text-foreground">
          Document differences at a glance
        </h2>
        <p className="text-sm text-muted-foreground">
          Highlights what changed between the last two uploads.
        </p>
      </div>

      <div className="space-y-4">
        {docsWithTwoVersions.map((doc) => (
          <div
            key={doc.id}
            className="rounded-2xl border border-border/60 bg-background/60 p-4 shadow-lg shadow-black/20"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="text-sm font-semibold text-foreground">
                  {doc.title}
                </h3>
                <p className="text-xs text-muted-foreground">
                  Updated {formatDate(doc.current.createdAt)} • Previous{" "}
                  {formatDate(doc.previous.createdAt)}
                </p>
              </div>
              <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                Versioned
              </span>
            </div>

            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-3">
                <p className="text-xs uppercase tracking-widest text-red-200">
                  Removed
                </p>
                <p className="mt-2 text-sm text-red-100">
                  {doc.diff?.prevSnippet}
                </p>
              </div>
              <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3">
                <p className="text-xs uppercase tracking-widest text-emerald-200">
                  Added
                </p>
                <p className="mt-2 text-sm text-emerald-100">
                  {doc.diff?.currSnippet}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
