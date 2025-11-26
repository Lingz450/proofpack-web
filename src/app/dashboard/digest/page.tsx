export const dynamic = "force-dynamic";

import Link from "next/link";
import { getDashboardData } from "../actions";

export default async function DigestPage() {
  const { user, documents, packs } = await getDashboardData();

  const now = new Date();

  const upcomingPacks = packs
    .filter(
      (pack) =>
        pack.targetSubmissionDate &&
        new Date(pack.targetSubmissionDate) >= now,
    )
    .map((pack) => {
      const target = new Date(pack.targetSubmissionDate!);
      const days =
        (target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24);
      return {
        ...pack,
        daysUntil: Math.round(days),
      };
    })
    .sort((a, b) => a.daysUntil - b.daysUntil);

  const expiringDocuments = documents
    .filter(
      (doc) =>
        doc.validUntil &&
        new Date(doc.validUntil) >= now &&
        (new Date(doc.validUntil).getTime() - now.getTime()) /
          (1000 * 60 * 60 * 24) <=
          60,
    )
    .map((doc) => {
      const expiry = new Date(doc.validUntil!);
      const days =
        (expiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24);
      return {
        ...doc,
        daysUntilExpiry: Math.round(days),
      };
    })
    .sort((a, b) => a.daysUntilExpiry - b.daysUntilExpiry);

  const closeToReady = packs.filter(
    (pack) => pack.readiness >= 70 && pack.status === "DRAFT",
  );

  const blockedPacks = packs.filter(
    (pack) => pack.readiness < 70 && pack.status === "DRAFT",
  );

  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10">
        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">
              Weekly digest
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Snapshot for {user.email}
            </p>
          </div>
          <Link
            href="/dashboard"
            className="text-xs text-sky-400 hover:text-sky-300"
          >
            ← Back to dashboard
          </Link>
        </header>

        <section className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <p className="text-xs font-medium text-slate-400">
              Upcoming submissions (next 30 days)
            </p>
            <p className="mt-2 text-3xl font-semibold">
              {
                upcomingPacks.filter((p) => p.daysUntil <= 30 && p.daysUntil >= 0)
                  .length
              }
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <p className="text-xs font-medium text-slate-400">
              Docs expiring soon (60 days)
            </p>
            <p className="mt-2 text-3xl font-semibold">
              {expiringDocuments.length}
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <p className="text-xs font-medium text-slate-400">
              Packs close to ready (&ge; 70%)
            </p>
            <p className="mt-2 text-3xl font-semibold">
              {closeToReady.length}
            </p>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1.4fr)]">
          <div className="space-y-4">
            <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
              <h2 className="text-sm font-semibold text-slate-200">
                Upcoming pack deadlines
              </h2>
              {upcomingPacks.length === 0 ? (
                <p className="text-xs text-slate-500">
                  No target submission dates set yet.
                </p>
              ) : (
                <ul className="space-y-2 text-xs">
                  {upcomingPacks.map((pack) => (
                    <li
                      key={pack.id}
                      className="flex items-center justify-between rounded-md border border-slate-800 bg-slate-950/40 px-3 py-2"
                    >
                      <div>
                        <p className="font-medium text-slate-100">
                          {pack.name}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          In {pack.daysUntil} days • Status:{" "}
                          {pack.status.replace(/_/g, " ")} • Readiness:{" "}
                          {pack.readiness}%
                        </p>
                      </div>
                      <Link
                        href={`/dashboard/packs/${pack.id}`}
                        className="text-[11px] text-sky-400 hover:text-sky-300"
                      >
                        View
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
              <h2 className="text-sm font-semibold text-slate-200">
                Packs close to ready
              </h2>
              {closeToReady.length === 0 ? (
                <p className="text-xs text-slate-500">
                  No packs over 70% readiness yet.
                </p>
              ) : (
                <ul className="space-y-2 text-xs">
                  {closeToReady.map((pack) => (
                    <li
                      key={pack.id}
                      className="flex items-center justify-between rounded-md border border-slate-800 bg-slate-950/40 px-3 py-2"
                    >
                      <div>
                        <p className="font-medium text-slate-100">
                          {pack.name}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          Readiness: {pack.readiness}% • Status:{" "}
                          {pack.status.replace(/_/g, " ")}
                        </p>
                      </div>
                      <Link
                        href={`/dashboard/packs/${pack.id}`}
                        className="text-[11px] text-sky-400 hover:text-sky-300"
                      >
                        Open
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
              <h2 className="text-sm font-semibold text-slate-200">
                Packs that need attention
              </h2>
              {blockedPacks.length === 0 ? (
                <p className="text-xs text-slate-500">
                  No draft packs below 70% readiness.
                </p>
              ) : (
                <ul className="space-y-2 text-xs">
                  {blockedPacks.map((pack) => (
                    <li
                      key={pack.id}
                      className="flex items-center justify-between rounded-md border border-slate-800 bg-slate-950/40 px-3 py-2"
                    >
                      <div>
                        <p className="font-medium text-slate-100">
                          {pack.name}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          Readiness: {pack.readiness}% • Status:{" "}
                          {pack.status.replace(/_/g, " ")}
                        </p>
                      </div>
                      <Link
                        href={`/dashboard/packs/${pack.id}`}
                        className="text-[11px] text-sky-400 hover:text-sky-300"
                      >
                        Open
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
              <h2 className="text-sm font-semibold text-slate-200">
                Documents expiring soon
              </h2>
              {expiringDocuments.length === 0 ? (
                <p className="text-xs text-slate-500">
                  No documents expiring in the next 60 days.
                </p>
              ) : (
                <ul className="space-y-2 text-xs">
                  {expiringDocuments.map((doc) => (
                    <li
                      key={doc.id}
                      className="rounded-md border border-slate-800 bg-slate-950/40 px-3 py-2"
                    >
                      <p className="font-medium text-slate-100">{doc.title}</p>
                      <p className="text-[11px] text-slate-500">
                        Expires in {doc.daysUntilExpiry} days •{" "}
                        {doc.category
                          .toLowerCase()
                          .replace(/_/g, " ")
                          .replace(/^\w/, (c) => c.toUpperCase())}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

