import Link from "next/link";
import {
  createPack,
  deleteUserTemplate,
  deleteAccountAndVault,
  getDashboardData,
  renameUserTemplate,
} from "./actions";
import { DOCUMENT_CATEGORIES } from "@/lib/documentCategories";
import { PACK_TEMPLATES } from "@/lib/packTemplates";
import { UploadDocumentForm } from "./UploadDocumentForm";
import { QuickActions } from "@/components/QuickActions";
import { SearchBar } from "@/components/SearchBar";
import { NotificationsCenter } from "@/components/NotificationsCenter";
import { RecentActivity } from "@/components/RecentActivity";
import { AnalyticsDashboard } from "@/components/AnalyticsDashboard";
import { BulkOperations } from "@/components/BulkOperations";
import { DocumentPreview } from "@/components/DocumentPreview";
import { SmartRecommendations } from "@/components/SmartRecommendations";
import { ViewModeToggle } from "@/components/ViewModeToggle";
import { OnboardingChecklist } from "@/components/OnboardingChecklist";
import { AiInsights } from "@/components/AiInsights";
import { CollaborationHub } from "@/components/CollaborationHub";
import { TimelineView } from "@/components/TimelineView";
import { HeatmapView } from "@/components/HeatmapView";
import { ProgressRings } from "@/components/ProgressRings";
import { ReminderScheduler } from "@/components/ReminderScheduler";
import { DocumentDiffView } from "@/components/DocumentDiffView";
import { IntegrationsPanel } from "@/components/IntegrationsPanel";
import { PackCelebration } from "@/components/PackCelebration";
import { CustomizableWidgetGrid } from "@/components/CustomizableWidgetGrid";

type DashboardSearchParams = {
  category?: string;
  issuer?: string;
  from?: string;
  to?: string;
  used?: string;
};

export default async function DashboardPage(props: {
  searchParams?: Promise<DashboardSearchParams>;
}) {
  const resolvedParams =
    (props.searchParams ? await props.searchParams : undefined) ?? {};
  const searchParams = resolvedParams as DashboardSearchParams;

  const { user, documents, packs, userTemplates } = await getDashboardData();
  const dateNow = new Date();
  const timestampNow = dateNow.getTime();
  const linkedDocumentsCount = packs.reduce(
    (acc: number, pack: (typeof packs)[number]) =>
      acc + pack.documents.length,
    0,
  );
  const unlinkedDocuments = documents.filter(
    (doc: (typeof documents)[number]) =>
      (doc._count?.packLinks ?? 0) === 0,
  );
  const expiringSoonDocuments = documents
    .filter(
      (doc: (typeof documents)[number]) =>
        doc.validUntil &&
        new Date(doc.validUntil) >= dateNow &&
        (new Date(doc.validUntil).getTime() - timestampNow) /
          (1000 * 60 * 60 * 24) <=
          45,
    )
    .map((doc: (typeof documents)[number]) => {
      const expiry = new Date(doc.validUntil!);
      const days =
        (expiry.getTime() - timestampNow) / (1000 * 60 * 60 * 24);
      return {
        id: doc.id,
        title: doc.title,
        daysRemaining: Math.ceil(days),
      };
    });
  const lowReadinessPacks =
    packs.filter(
      (pack: (typeof packs)[number]) => (pack.readiness ?? 0) < 80,
    ) ?? [];
  const shareReadyPacks = packs
    .filter(
      (pack: (typeof packs)[number]) => (pack.readiness ?? 0) >= 80,
    )
    .slice(0, 3);
  const averageReadiness =
    packs.length === 0
      ? 0
      : Math.round(
          packs.reduce(
            (acc: number, pack: (typeof packs)[number]) =>
              acc + (pack.readiness ?? 0),
            0,
          ) / packs.length,
        );
  const completionRate =
    packs.length === 0
      ? 0
      : Math.round((shareReadyPacks.length / packs.length) * 100);
  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
  const freshDocumentsCount = documents.filter(
    (doc: (typeof documents)[number]) => {
      const updated = doc.updatedAt ?? doc.createdAt;
      return updated && new Date(updated) >= thirtyDaysAgo;
    },
  ).length;
  const freshnessRate =
    documents.length === 0
      ? 0
      : Math.round((freshDocumentsCount / documents.length) * 100);

  const categoryFilter =
    typeof searchParams.category === "string" ? searchParams.category : "";
  const issuerFilter =
    typeof searchParams.issuer === "string" ? searchParams.issuer : "";
  const usedFilter =
    typeof searchParams.used === "string" ? searchParams.used : "all";
  const fromFilter =
    typeof searchParams.from === "string" ? searchParams.from : "";
  const toFilter =
    typeof searchParams.to === "string" ? searchParams.to : "";

  const fromDate = fromFilter ? new Date(fromFilter) : null;
  const toDate = toFilter ? new Date(toFilter) : null;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const filteredDocuments = documents.filter((doc: any) => {
    if (categoryFilter && doc.category !== categoryFilter) {
      return false;
    }

    if (issuerFilter) {
      const issuer = doc.issuer ?? "";
      if (!issuer.toLowerCase().includes(issuerFilter.toLowerCase())) {
        return false;
      }
    }

    if (usedFilter === "in" && doc._count?.packLinks === 0) {
      return false;
    }

    if (usedFilter === "out" && (doc._count?.packLinks ?? 0) > 0) {
      return false;
    }

    if (fromDate || toDate) {
      if (!doc.issuedDate) {
        return false;
      }
      const issuedTime = new Date(doc.issuedDate).getTime();
      if (fromDate && issuedTime < fromDate.getTime()) {
        return false;
      }
      if (toDate && issuedTime > toDate.getTime()) {
        return false;
      }
    }

    return true;
  });

  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 animate-fade-in">
        <header className="group relative overflow-hidden rounded-3xl border border-slate-700/30 bg-gradient-to-br from-slate-900/95 via-slate-900/90 to-slate-800/95 shadow-2xl backdrop-blur-xl transition-all duration-300 hover:border-slate-600/40">
          {/* Animated Background Elements */}
          <div className="absolute -right-32 -top-32 h-64 w-64 rounded-full bg-gradient-to-br from-sky-500/10 to-cyan-500/10 blur-3xl transition-all duration-700 group-hover:scale-110" />
          <div className="absolute -left-32 -bottom-32 h-64 w-64 rounded-full bg-gradient-to-tr from-violet-500/10 to-purple-500/10 blur-3xl transition-all duration-700 group-hover:scale-110" />
          <div className="absolute right-1/4 top-1/2 h-48 w-48 rounded-full bg-gradient-to-r from-emerald-500/5 to-teal-500/5 blur-3xl" />
          
          {/* Grid Pattern Overlay */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjAzIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30" />
          
          <div className="relative p-6 sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              {/* Left: Enhanced Branding */}
              <div className="flex items-start gap-5">
                {/* Logo with Premium Effects */}
                <div className="group/logo relative flex h-20 w-20 flex-shrink-0 items-center justify-center">
                  {/* Glow effect */}
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-sky-500/30 to-violet-500/30 opacity-0 blur-xl transition-opacity duration-500 group-hover/logo:opacity-100" />
                  
                  {/* Main logo */}
                  <div className="relative flex h-full w-full items-center justify-center rounded-3xl bg-gradient-to-br from-sky-500/20 via-cyan-500/15 to-violet-500/20 shadow-xl shadow-sky-500/20 ring-1 ring-white/10 backdrop-blur-sm transition-all duration-300 group-hover/logo:scale-105 group-hover/logo:ring-white/20">
                    <svg className="h-10 w-10 text-sky-400 transition-all duration-300 group-hover/logo:scale-110 group-hover/logo:text-sky-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    
                    {/* Active indicator with pulse */}
                    <div className="absolute -right-1 -top-1 flex h-4 w-4">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-4 w-4 rounded-full bg-emerald-500 ring-2 ring-slate-900 shadow-lg shadow-emerald-500/50" />
                    </div>
                  </div>
                </div>

                {/* Brand Info */}
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <h1 className="bg-gradient-to-r from-slate-50 via-slate-100 to-slate-200 bg-clip-text text-4xl font-bold tracking-tight text-transparent">
                      ProofPack
                    </h1>
                    <span className="rounded-lg bg-gradient-to-r from-sky-500/10 to-violet-500/10 px-2.5 py-1 text-xs font-semibold text-sky-400 ring-1 ring-sky-500/20 backdrop-blur-sm">
                      Pro
                    </span>
                  </div>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-400">
                    All your life proofs in one calm, organized place
                  </p>
                  
                  {/* Status Pills */}
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <div className="group/pill relative overflow-hidden rounded-full bg-gradient-to-r from-emerald-500/10 to-teal-500/10 px-3 py-1.5 ring-1 ring-emerald-500/20 transition-all hover:ring-emerald-500/40">
                      <div className="flex items-center gap-2">
                        <div className="relative flex h-2 w-2">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                        </div>
                        <span className="text-xs font-semibold text-emerald-400">Active</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 rounded-full bg-slate-800/40 px-3 py-1.5 ring-1 ring-slate-700/50 backdrop-blur-sm">
                      <svg className="h-3.5 w-3.5 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <span className="text-xs font-medium text-slate-400">{documents.length} docs</span>
                    </div>
                    
                    <div className="flex items-center gap-2 rounded-full bg-slate-800/40 px-3 py-1.5 ring-1 ring-slate-700/50 backdrop-blur-sm">
                      <svg className="h-3.5 w-3.5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                      </svg>
                      <span className="text-xs font-medium text-slate-400">{packs.length} packs</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: User Section & Actions */}
              <div className="flex flex-col gap-4 lg:items-end">
                {/* User Card */}
                <div className="group/user rounded-xl border border-slate-700/50 bg-gradient-to-br from-slate-800/60 to-slate-900/60 p-4 backdrop-blur-xl transition-all hover:border-slate-600/60">
                  <div className="flex items-center gap-3">
                    {/* Avatar with Glow */}
                    <div className="relative">
                      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-sky-500/40 to-violet-500/40 opacity-0 blur-lg transition-opacity duration-500 group-hover/user:opacity-100" />
                      <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-sky-500/30 via-cyan-500/20 to-violet-500/30 text-base font-bold text-sky-400 ring-2 ring-slate-700/50 shadow-lg transition-all duration-300 group-hover/user:scale-105 group-hover/user:ring-sky-500/50">
                        {user.email.charAt(0).toUpperCase()}
                      </div>
                      <div className="absolute -bottom-0.5 -right-0.5 h-4 w-4 rounded-full border-2 border-slate-900 bg-emerald-500 shadow-lg shadow-emerald-500/50" />
                    </div>
                    
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-medium text-slate-500">Signed in as</div>
                      <div className="mt-0.5 truncate text-sm font-semibold text-slate-200">
                        {user.email}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-2">
                  <NotificationsCenter />

                  <Link
                    href="/dashboard/digest"
                    className="group/btn relative overflow-hidden rounded-lg bg-gradient-to-r from-slate-800/80 to-slate-700/80 px-4 py-2.5 text-sm font-medium text-slate-300 ring-1 ring-slate-700/50 backdrop-blur-sm transition-all hover:ring-slate-600 hover:text-slate-100"
                    title="View weekly digest"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-sky-500/0 via-sky-500/10 to-sky-500/0 opacity-0 transition-opacity group-hover/btn:opacity-100" />
                    <div className="relative flex items-center gap-2">
                      <svg className="h-4 w-4 transition-transform group-hover/btn:scale-110" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                      </svg>
                      <span className="hidden md:inline">Digest</span>
                    </div>
                  </Link>

                  <Link
                    href="/logout"
                    className="group/btn relative overflow-hidden rounded-lg bg-gradient-to-r from-slate-800/80 to-slate-700/80 px-4 py-2.5 text-sm font-medium text-slate-300 ring-1 ring-slate-700/50 backdrop-blur-sm transition-all hover:ring-slate-600 hover:text-slate-100"
                    title="Sign out"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-amber-500/0 via-amber-500/10 to-amber-500/0 opacity-0 transition-opacity group-hover/btn:opacity-100" />
                    <div className="relative flex items-center gap-2">
                      <svg className="h-4 w-4 transition-transform group-hover/btn:scale-110" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                      </svg>
                      <span className="hidden md:inline">Sign out</span>
                    </div>
                  </Link>

                  <form action={deleteAccountAndVault} className="hidden sm:inline">
                    <button
                      type="submit"
                      className="group/btn relative overflow-hidden rounded-lg bg-gradient-to-r from-red-500/10 to-red-600/10 px-4 py-2.5 text-sm font-medium text-red-400 ring-1 ring-red-500/30 backdrop-blur-sm transition-all hover:bg-red-500/20 hover:ring-red-500/50 hover:text-red-300"
                      title="Delete account & vault"
                      aria-label="Delete account and vault"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-red-500/0 via-red-500/20 to-red-500/0 opacity-0 transition-opacity group-hover/btn:opacity-100" />
                      <div className="relative flex items-center gap-2">
                        <svg className="h-4 w-4 transition-transform group-hover/btn:scale-110" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                        <span className="hidden lg:inline">Delete</span>
                      </div>
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </header>

        <OnboardingChecklist
          documentsCount={documents.length}
          packsCount={packs.length}
          linkedDocumentsCount={linkedDocumentsCount}
          userTemplatesCount={userTemplates.length}
        />

        {/* Search Bar */}
        <div className="w-full">
          <SearchBar />
        </div>

        {/* Analytics Dashboard */}
        <AnalyticsDashboard 
          totalDocuments={documents.length} 
          totalPacks={packs.length}
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          storageUsed={documents.reduce((acc: number, doc: any) => acc + doc.sizeBytes, 0)}
        />

        <div className="grid gap-6 lg:grid-cols-2">
          <TimelineView documents={documents} packs={packs} />
          <HeatmapView documents={documents} packs={packs} />
        </div>

        <ProgressRings
          readiness={averageReadiness}
          completionRate={completionRate}
          freshnessRate={freshnessRate}
        />

        <ReminderScheduler
          documents={documents.map((doc) => ({ id: doc.id, title: doc.title }))}
          packs={packs.map((pack) => ({ id: pack.id, name: pack.name }))}
        />

        <DocumentDiffView
          documents={documents
            .filter((doc) => doc.versions && doc.versions.length > 0)
            .map((doc) => ({
              id: doc.id,
              title: doc.title,
              versions: doc.versions,
            }))}
        />

        <IntegrationsPanel />

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {/* Documents Card */}
          <div className="tilt-card group relative overflow-hidden rounded-xl border border-slate-700/50 bg-gradient-to-br from-sky-500/10 via-slate-900/80 to-slate-900/40 p-6 shadow-lg backdrop-blur-sm transition-all hover:border-sky-500/50 hover:shadow-xl hover:shadow-sky-500/10">
            <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-sky-500/10 blur-2xl transition-all group-hover:bg-sky-500/20" />
            <div className="relative">
              <div className="mb-3 inline-flex rounded-lg bg-sky-500/20 p-2.5">
                <svg className="h-6 w-6 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-400">Total documents</p>
              <p className="text-4xl font-bold text-slate-50">{documents.length}</p>
            </div>
          </div>

          {/* Packs Card */}
          <div className="tilt-card group relative overflow-hidden rounded-xl border border-slate-700/50 bg-gradient-to-br from-emerald-500/10 via-slate-900/80 to-slate-900/40 p-6 shadow-lg backdrop-blur-sm transition-all hover:border-emerald-500/50 hover:shadow-xl hover:shadow-emerald-500/10">
            <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-emerald-500/10 blur-2xl transition-all group-hover:bg-emerald-500/20" />
            <div className="relative">
              <div className="mb-3 inline-flex rounded-lg bg-emerald-500/20 p-2.5">
                <svg className="h-6 w-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-400">Active packs</p>
              <p className="text-4xl font-bold text-slate-50">{packs.length}</p>
            </div>
          </div>

          {/* Readiness Card */}
          <div className="tilt-card group relative overflow-hidden rounded-xl border border-slate-700/50 bg-gradient-to-br from-violet-500/10 via-slate-900/80 to-slate-900/40 p-6 shadow-lg backdrop-blur-sm transition-all hover:border-violet-500/50 hover:shadow-xl hover:shadow-violet-500/10">
            <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-violet-500/10 blur-2xl transition-all group-hover:bg-violet-500/20" />
            <div className="relative">
              <div className="mb-3 inline-flex rounded-lg bg-violet-500/20 p-2.5">
                <svg className="h-6 w-6 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-400">Readiness</p>
              <p className="text-sm leading-relaxed text-slate-300">
                Updates as you link documents to requirements
              </p>
            </div>
          </div>
        </section>

        {/* Smart Recommendations & Recent Activity */}
        <div className="grid gap-6 lg:grid-cols-2">
          <SmartRecommendations />
          <AiInsights
            unlinkedDocuments={unlinkedDocuments.length}
            expiringDocuments={expiringSoonDocuments}
            lowReadinessPacks={lowReadinessPacks}
            hasTemplates={userTemplates.length > 0}
            totalPacks={packs.length}
          />
        </div>

        <CollaborationHub
          totalPacks={packs.length}
          shareReadyPacks={shareReadyPacks}
        />

        <PackCelebration readyCount={shareReadyPacks.length} />

        <RecentActivity />

        <section
          id="upload-documents"
          className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1.4fr)]"
        >
          <div className="space-y-4" id="pack-planner">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/10">
                <svg className="h-4 w-4 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              </div>
              <h2 className="text-base font-semibold text-slate-200">
                Upload documents
              </h2>
            </div>
            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
            <UploadDocumentForm categories={DOCUMENT_CATEGORIES as any} />

            <div className="space-y-4 rounded-xl border border-slate-700/50 bg-slate-900/60 p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2">
                  <svg className="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <h3 className="text-base font-semibold text-slate-200">
                    Your documents
                  </h3>
                  <span className="rounded-full bg-slate-800/70 px-3 py-1 text-xs font-medium text-slate-300 ring-1 ring-slate-700/50">
                    {documents.length === 0 ? (
                      <span className="flex items-center gap-1.5">
                        <svg className="h-3 w-3 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                        <span className="tracking-wide uppercase text-[0.65rem] text-slate-400">No documents yet</span>
                      </span>
                    ) : (
                      `${filteredDocuments.length} shown • ${documents.length} total`
                    )}
                  </span>
                </div>
                <ViewModeToggle />
              </div>
              <form
                method="get"
                className="grid gap-3 rounded-lg border border-slate-700/50 bg-slate-950/40 p-4 text-xs sm:grid-cols-3"
              >
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-slate-300">
                    Category
                  </label>
                  <div className="relative">
                  <select
                    name="category"
                    defaultValue={categoryFilter}
                    title="Filter by category"
                    className="w-full appearance-none rounded-md border border-slate-700/50 bg-slate-900/50 px-3 py-2 pr-8 text-xs transition-all focus:border-sky-500 focus:bg-slate-900 focus:ring-1 focus:ring-sky-500/20 focus:outline-none"
                  >
                    <option value="">All categories</option>
                      {DOCUMENT_CATEGORIES.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    <svg className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-slate-300">
                    Issuer / bank
                  </label>
                  <div className="relative">
                    <input
                      name="issuer"
                      defaultValue={issuerFilter}
                      placeholder="e.g. GTBank, Zenith"
                      className="w-full rounded-md border border-slate-700/50 bg-slate-900/50 px-3 py-2 pr-8 text-xs placeholder:text-slate-500 transition-all focus:border-sky-500 focus:bg-slate-900 focus:ring-1 focus:ring-sky-500/20 focus:outline-none"
                    />
                    <svg className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-slate-300">
                    In packs
                  </label>
                  <div className="relative">
                  <select
                    name="used"
                    defaultValue={usedFilter}
                    title="Filter by pack usage"
                    className="w-full appearance-none rounded-md border border-slate-700/50 bg-slate-900/50 px-3 py-2 pr-8 text-xs transition-all focus:border-sky-500 focus:bg-slate-900 focus:ring-1 focus:ring-sky-500/20 focus:outline-none"
                  >
                    <option value="all">All documents</option>
                      <option value="in">In a pack</option>
                      <option value="out">Not in any pack</option>
                    </select>
                    <svg className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-slate-300">
                    From date
                  </label>
                  <input
                    type="date"
                    name="from"
                    defaultValue={fromFilter}
                    title="From date"
                    aria-label="Filter from date"
                    className="w-full rounded-md border border-slate-700/50 bg-slate-900/50 px-3 py-2 text-xs transition-all focus:border-sky-500 focus:bg-slate-900 focus:ring-1 focus:ring-sky-500/20 focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-slate-300">
                    To date
                  </label>
                  <input
                    type="date"
                    name="to"
                    defaultValue={toFilter}
                    title="To date"
                    aria-label="Filter to date"
                    className="w-full rounded-md border border-slate-700/50 bg-slate-900/50 px-3 py-2 text-xs transition-all focus:border-sky-500 focus:bg-slate-900 focus:ring-1 focus:ring-sky-500/20 focus:outline-none"
                  />
                </div>

                <div className="flex items-end justify-end">
                  <button
                    type="submit"
                    className="group inline-flex items-center gap-1.5 rounded-lg bg-slate-800/80 px-4 py-2 text-xs font-medium text-slate-100 transition-all hover:bg-slate-700"
                  >
                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                    </svg>
                    Apply filters
                  </button>
                </div>
              </form>
              <div className="space-y-2">
                {documents.length === 0 ? (
                  <div className="group relative overflow-hidden rounded-2xl border-2 border-dashed border-slate-700/30 bg-gradient-to-br from-slate-900/40 via-slate-900/20 to-slate-800/40 p-12 text-center transition-all hover:border-sky-500/30 hover:bg-slate-900/60">
                    {/* Background decoration */}
                    <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-sky-500/5 blur-3xl transition-all group-hover:bg-sky-500/10" />
                    <div className="absolute -left-20 -bottom-20 h-40 w-40 rounded-full bg-violet-500/5 blur-3xl transition-all group-hover:bg-violet-500/10" />
                    
                    <div className="relative">
                      {/* Icon */}
                      <div className="mb-6 flex justify-center">
                        <div className="relative flex h-20 w-20 items-center justify-center">
                          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-sky-500/20 to-violet-500/20 blur-xl opacity-50 transition-opacity group-hover:opacity-100" />
                          <div className="relative flex h-full w-full items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500/10 to-violet-500/10 ring-1 ring-white/10">
                            <svg className="h-10 w-10 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                            </svg>
                          </div>
                        </div>
                      </div>
                      
                      {/* Text */}
                      <h4 className="mb-2 text-lg font-semibold text-slate-200">No documents yet</h4>
                      <p className="mx-auto max-w-sm text-sm leading-relaxed text-slate-400">
                        Upload your first bank statement, ID or employment letter to start building your secure vault
                      </p>
                      
                      {/* Quick Actions */}
                      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                        <div className="flex items-center gap-2 rounded-lg bg-sky-500/10 px-3 py-1.5 text-xs font-medium text-sky-400 ring-1 ring-sky-500/20">
                          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                          </svg>
                          Drag & drop files
                        </div>
                        <div className="flex items-center gap-2 rounded-lg bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-400 ring-1 ring-emerald-500/20">
                          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                          </svg>
                          Auto-categorization
                        </div>
                      </div>
                    </div>
                  </div>
                ) : filteredDocuments.length === 0 ? (
                  <div className="group relative overflow-hidden rounded-2xl border-2 border-dashed border-slate-700/30 bg-gradient-to-br from-slate-900/40 via-slate-900/20 to-slate-800/40 p-12 text-center transition-all hover:border-amber-500/30">
                    {/* Background decoration */}
                    <div className="absolute -right-16 -top-16 h-32 w-32 rounded-full bg-amber-500/5 blur-3xl transition-all group-hover:bg-amber-500/10" />
                    
                    <div className="relative">
                      <div className="mb-6 flex justify-center">
                        <div className="relative flex h-16 w-16 items-center justify-center">
                          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 blur-xl opacity-50" />
                          <div className="relative flex h-full w-full items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500/10 to-orange-500/10 ring-1 ring-white/10">
                            <svg className="h-8 w-8 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                            </svg>
                          </div>
                        </div>
                      </div>
                      <h4 className="mb-2 text-lg font-semibold text-slate-200">No documents match filters</h4>
                      <p className="mx-auto max-w-sm text-sm text-slate-400">
                        Try adjusting your filter criteria to see more results
                      </p>
                    </div>
                  </div>
                ) : (
                  <ul className="space-y-3 text-sm">
                    {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                    {filteredDocuments.map((doc: any) => (
                      <li
                        key={doc.id}
                        className="group flex flex-col gap-3 rounded-lg border border-slate-700/50 bg-slate-900/40 p-4 transition-all hover:border-slate-600 hover:bg-slate-900/60"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/10">
                                <svg className="h-4 w-4 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                              </div>
                              <div className="flex-1">
                                <p className="font-semibold text-slate-100 group-hover:text-white">
                                  {doc.title}
                                </p>
                                <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                                  <span className="inline-flex items-center gap-1 rounded-md bg-slate-800/50 px-2 py-0.5">
                              {doc.category
                                .toLowerCase()
                                .replace(/_/g, " ")
                                .replace(/^\w/, (c: string) => c.toUpperCase())}
                                  </span>
                                  {doc.issuer && (
                                    <span className="inline-flex items-center gap-1">
                                      <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                      </svg>
                                      {doc.issuer}
                                    </span>
                                  )}
                                </div>
                                <div className="mt-1 flex flex-wrap items-center gap-3 text-[11px] text-slate-500">
                                  <span className="inline-flex items-center gap-1">
                                    <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                    </svg>
                                    {(doc.sizeBytes / 1024).toFixed(1)} KB
                                  </span>
                                  <span className="inline-flex items-center gap-1">
                                    <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                    </svg>
                                    {doc._count?.packLinks ?? 0} packs
                                  </span>
                                  <span className="inline-flex items-center gap-1">
                                    <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    {doc._count?.versions ?? 1} version{doc._count && doc._count.versions !== 1 ? "s" : ""}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10">
                <svg className="h-4 w-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <h2 className="text-base font-semibold text-slate-200">
                Packs
              </h2>
            </div>
            <form
              action={createPack}
              className="space-y-5 rounded-xl border border-slate-700/50 bg-gradient-to-br from-slate-900/80 to-slate-900/40 p-6 shadow-xl backdrop-blur-sm hover:border-slate-700"
            >
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-medium text-slate-200">
                  <svg className="h-4 w-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                  Pack name
                </label>
                <input
                  name="name"
                  placeholder="e.g. Canada Study Visa"
                  className="w-full rounded-lg border border-slate-700/50 bg-slate-950/50 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 transition-all focus:border-emerald-500 focus:bg-slate-950 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-medium text-slate-200">
                  <svg className="h-4 w-4 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  Purpose / notes
                  <span className="text-xs font-normal text-slate-500">(Optional)</span>
                </label>
                <textarea
                  name="purpose"
                  rows={2}
                  placeholder="e.g. 'Sept 2026 intake', 'Apartment in Lekki'"
                  className="w-full resize-none rounded-lg border border-slate-700/50 bg-slate-950/50 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 transition-all focus:border-emerald-500 focus:bg-slate-950 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-medium text-slate-200">
                  <svg className="h-4 w-4 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                  </svg>
                  Start from template
                </label>
                <div className="relative">
                  <select
                    name="templateKey"
                    title="Select template"
                    className="w-full appearance-none rounded-lg border border-slate-700/50 bg-slate-950/50 px-4 py-2.5 pr-10 text-sm text-slate-100 transition-all focus:border-emerald-500 focus:bg-slate-950 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none"
                  >
                    <option value="">No template – start empty</option>
                    {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                    {PACK_TEMPLATES.map((template: any) => (
                      <option key={template.key} value={template.key}>
                        {template.name}
                      </option>
                    ))}
                    {userTemplates.length > 0 && (
                      <optgroup label="Your templates">
                        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                        {userTemplates.map((template: any) => (
                          <option
                            key={template.id}
                            value={`user:${template.id}`}
                          >
                            {template.name}
                          </option>
                        ))}
                      </optgroup>
                    )}
                  </select>
                  <svg className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
                <p className="flex items-start gap-2 text-xs text-slate-500">
                  <svg className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Templates auto-create a checklist of requirements for visas, jobs or apartments</span>
                </p>
              </div>

              <button
                type="submit"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-emerald-600 to-emerald-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/30 transition-all hover:shadow-xl hover:shadow-emerald-500/40"
              >
                <svg className="h-4 w-4 transition-transform group-hover:scale-110" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                <span>Create pack</span>
              </button>
            </form>

            <div className="space-y-4 rounded-xl border border-slate-700/50 bg-slate-900/60 p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2">
                  <svg className="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                  <h3 className="text-base font-semibold text-slate-200">
                    Your packs
                  </h3>
                  <span className="rounded-full bg-slate-800/60 px-3 py-1 text-xs font-medium text-slate-400">
                    {packs.length === 0
                      ? "No packs yet"
                      : `${packs.length} active`}
                  </span>
                </div>
                <button className="flex items-center gap-2 rounded-lg bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-400 ring-1 ring-emerald-500/20 transition hover:bg-emerald-500/20">
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                  </svg>
                  Filter
                </button>
                </div>
                <div className="space-y-2">
                  {packs.length === 0 ? (
                    <div className="group relative overflow-hidden rounded-2xl border-2 border-dashed border-slate-700/30 bg-gradient-to-br from-slate-900/40 via-slate-900/20 to-slate-800/40 p-12 text-center transition-all hover:border-emerald-500/30 hover:bg-slate-900/60">
                      {/* Background decoration */}
                      <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-emerald-500/5 blur-3xl transition-all group-hover:bg-emerald-500/10" />
                      <div className="absolute -left-20 -bottom-20 h-40 w-40 rounded-full bg-sky-500/5 blur-3xl transition-all group-hover:bg-sky-500/10" />
                      
                      <div className="relative">
                        {/* Icon */}
                        <div className="mb-6 flex justify-center">
                          <div className="relative flex h-20 w-20 items-center justify-center">
                            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-sky-500/20 blur-xl opacity-50 transition-opacity group-hover:opacity-100" />
                            <div className="relative flex h-full w-full items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500/10 to-sky-500/10 ring-1 ring-white/10">
                              <svg className="h-10 w-10 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                              </svg>
                            </div>
                          </div>
                        </div>
                        
                        {/* Text */}
                        <h4 className="mb-2 text-lg font-semibold text-slate-200">No packs yet</h4>
                        <p className="mx-auto max-w-sm text-sm leading-relaxed text-slate-400">
                          Use templates like &quot;Canada Study Visa&quot; or &quot;Apartment Rental&quot; to start with a ready-made checklist
                        </p>
                        
                        {/* Template Hints */}
                        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
                          <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400 ring-1 ring-emerald-500/20">
                            📋 Templates available
                          </span>
                          <span className="rounded-full bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-400 ring-1 ring-sky-500/20">
                            ⚡ Quick setup
                          </span>
                        </div>
                      </div>
                    </div>
                  ) : (
                  <ul className="space-y-3 text-sm">
                    {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                    {packs.map((pack: any) => (
                      <li
                        key={pack.id}
                        className="group flex flex-col gap-3 rounded-lg border border-slate-700/50 bg-slate-900/40 p-4 transition-all hover:border-slate-600 hover:bg-slate-900/60"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10">
                                <svg className="h-4 w-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                </svg>
                              </div>
                              <div className="flex-1">
                                <p className="font-semibold text-slate-100 group-hover:text-white">
                                  {pack.name}
                                </p>
                                <div className="mt-1 flex flex-wrap items-center gap-2">
                                  {pack.templateLabel && (
                                    <span className="inline-flex items-center gap-1 rounded-md bg-sky-500/10 px-2 py-0.5 text-[11px] text-sky-400">
                                      <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                                      </svg>
                                      {pack.templateLabel}
                                    </span>
                                  )}
                                  <span className="inline-flex items-center gap-1 rounded-md bg-slate-800/50 px-2 py-0.5 text-[11px] text-slate-400">
                                    {pack.status.replace(/_/g, " ")}
                                  </span>
                                </div>
                                {pack.purpose && (
                                  <p className="mt-1 text-xs text-slate-500">
                                    {pack.purpose}
                                  </p>
                                )}
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-col items-end gap-2">
                            <div className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                              pack.readiness >= 80 
                                ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
                                : pack.readiness >= 50
                                ? 'border-amber-500/30 bg-amber-500/10 text-amber-400'
                                : 'border-red-500/30 bg-red-500/10 text-red-400'
                            }`}>
                              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                              </svg>
                              {pack.readiness}%
                            </div>
                            <Link
                              href={`/dashboard/packs/${pack.id}`}
                              className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-sky-400 transition-colors hover:bg-sky-500/10 hover:text-sky-300"
                            >
                              <span>View details</span>
                              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                              </svg>
                            </Link>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-slate-200">
                  My templates
                </h2>
                <p className="text-xs text-slate-500">
                  {userTemplates.length === 0
                    ? "No custom templates yet"
                    : `${userTemplates.length} saved`}
                </p>
              </div>
              {userTemplates.length === 0 ? (
                <p className="text-sm text-slate-500">
                  Configure a pack once, save it as a template on the pack
                  page, then reuse it here.
                </p>
              ) : (
                <ul className="space-y-3 text-xs">
                  {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                  {userTemplates.map((template: any) => (
                    <li
                      key={template.id}
                      className="rounded-md border border-slate-800 bg-slate-950/40 p-3"
                    >
                      <form
                        action={renameUserTemplate}
                        className="space-y-2"
                      >
                        <input
                          type="hidden"
                          name="templateId"
                          value={template.id}
                        />
                        <div className="space-y-1">
                          <label htmlFor={`template-name-${template.id}`} className="text-[11px] font-medium text-slate-300">
                            Name
                          </label>
                          <input
                            id={`template-name-${template.id}`}
                            name="name"
                            defaultValue={template.name}
                            title="Template name"
                            className="w-full rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-xs outline-none ring-0 placeholder:text-slate-500 focus:border-sky-500"
                          />
                        </div>
                        <div className="space-y-1">
                          <label htmlFor={`template-desc-${template.id}`} className="text-[11px] font-medium text-slate-300">
                            Description
                          </label>
                          <textarea
                            id={`template-desc-${template.id}`}
                            name="description"
                            rows={2}
                            defaultValue={template.description ?? ""}
                            title="Template description"
                            className="w-full rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-xs outline-none ring-0 placeholder:text-slate-500 focus:border-sky-500"
                          />
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-[11px] text-slate-500">
                            {template._count?.requirements ?? 0} requirements
                          </p>
                          <div className="flex gap-2">
                            <button
                              type="submit"
                              className="rounded-full bg-slate-800 px-3 py-1 text-[11px] font-medium text-slate-100 hover:bg-slate-700"
                            >
                              Save
                            </button>
                            <form
                              action={deleteUserTemplate}
                              className="inline"
                            >
                              <input
                                type="hidden"
                                name="templateId"
                                value={template.id}
                              />
                              <button
                                type="submit"
                                title="Delete template"
                                aria-label={`Delete template ${template.name}`}
                                className="rounded-full border border-red-500 px-3 py-1 text-[11px] font-medium text-red-300 hover:bg-red-500/10"
                              >
                                Delete
                              </button>
                            </form>
                          </div>
                        </div>
                      </form>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>

        {/* Floating Features */}
        <CustomizableWidgetGrid
          widgets={[
            { id: "quick", label: "Quick Actions", node: <QuickActions /> },
            { id: "bulk", label: "Bulk Operations", node: <BulkOperations /> },
            { id: "preview", label: "Document Preview", node: <DocumentPreview /> },
          ]}
        />
      </div>
    </main>
  );
}
