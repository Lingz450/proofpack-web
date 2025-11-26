import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import {
  addComment,
  addPackRequirement,
  createPackShare,
  getOrCreateDemoUser,
  linkDocumentToRequirement,
  revokePackShare,
  savePackAsTemplate,
  updatePackStatus,
} from "../../actions";
import { DOCUMENT_CATEGORIES } from "@/lib/documentCategories";

type PageProps = {
  params: Promise<{
    packId: string;
  }>;
};

export default async function PackDetailPage(props: PageProps) {
  const params = await props.params;
  const user = await getOrCreateDemoUser();

  const pack = await prisma.pack.findFirst({
    where: { id: params.packId, userId: user.id },
    include: {
      requirements: {
        orderBy: { position: "asc" },
      },
      documents: {
        include: {
          document: true,
          requirement: true,
        },
        orderBy: { createdAt: "asc" },
      },
      shares: {
        include: {
          _count: {
            select: { activities: true, comments: true },
          },
        },
        orderBy: { createdAt: "desc" },
      },
      comments: {
        include: {
          requirement: true,
          document: true,
          share: true,
        },
        orderBy: { createdAt: "asc" },
      },
    },
  });

  if (!pack) {
    notFound();
  }

  const allDocuments = await prisma.document.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
  });

  let totalRequiredUnits = 0;
  let completedUnits = 0;
  const warnings = new Set<string>();
  const now = new Date();

  const requirementsWithCounts = pack.requirements.map((requirement) => {
    const linked = pack.documents.filter(
      (link) => link.requirementId === requirement.id,
    );

    const requiredCount = requirement.requiredCount || 1;

    const validLinks = linked.filter((link) => {
      if (!requirement.maxAgeDays || !link.document.issuedDate) {
        return true;
      }
      const issued = new Date(link.document.issuedDate);
      const ageDays =
        (now.getTime() - issued.getTime()) / (1000 * 60 * 60 * 24);
      return ageDays <= requirement.maxAgeDays;
    });

    const attachedCount = linked.length;
    const effectiveAttachedCount = validLinks.length;
    const missingCount = Math.max(requiredCount - effectiveAttachedCount, 0);

    if (!requirement.isOptional) {
      totalRequiredUnits += requiredCount;
      completedUnits += Math.min(effectiveAttachedCount, requiredCount);
    }

    if (requirement.maxAgeDays) {
      for (const link of linked) {
        if (!link.document.issuedDate) continue;
        const issued = new Date(link.document.issuedDate);
        const ageDays =
          (now.getTime() - issued.getTime()) / (1000 * 60 * 60 * 24);
        if (ageDays > requirement.maxAgeDays) {
          const message = `“${requirement.label}” document “${link.document.title}” is older than ${requirement.maxAgeDays} days.`;
          warnings.add(message);
        }
      }
    }

    for (const link of linked) {
      if (
        link.document.category === "IDENTITY_DOCUMENT" &&
        link.document.validUntil
      ) {
        const validUntil = new Date(link.document.validUntil);
        const daysToExpiry =
          (validUntil.getTime() - now.getTime()) / (1000 * 60 * 60 * 24);
        if (daysToExpiry > 0 && daysToExpiry <= 180) {
          const message = `ID “${link.document.title}” expires in approximately ${Math.round(
            daysToExpiry,
          )} days.`;
          warnings.add(message);
        }
      }
    }

    const availableDocuments = allDocuments.filter((doc) => {
      const alreadyLinked = linked.some((link) => link.documentId === doc.id);
      return doc.category === requirement.category && !alreadyLinked;
    });

    const hasStale =
      requirement.maxAgeDays !== null &&
      requirement.maxAgeDays !== undefined &&
      validLinks.length < linked.length;

    const commentsForRequirement = pack.comments.filter(
      (comment) => comment.requirementId === requirement.id,
    );

    return {
      requirement,
      linked,
      attachedCount,
      effectiveAttachedCount,
      missingCount,
      availableDocuments,
      hasStale,
      commentsForRequirement,
    };
  });

  const readiness =
    totalRequiredUnits === 0
      ? 0
      : Math.round((completedUnits / totalRequiredUnits) * 100);

  const assistantSuggestions: string[] = [];

  const missingRequired = requirementsWithCounts.filter(
    ({ requirement, missingCount }) =>
      !requirement.isOptional && missingCount > 0,
  );

  if (missingRequired.length > 0) {
    assistantSuggestions.push(
      `You still have ${missingRequired.length} required item${
        missingRequired.length > 1 ? "s" : ""
      } missing: ${missingRequired
        .map(({ requirement }) => `“${requirement.label}”`)
        .join(", ")}.`,
    );
  } else if (readiness === 100) {
    assistantSuggestions.push(
      "All required items are attached. You look ready to submit this pack.",
    );
  }

  if (warnings.size > 0) {
    assistantSuggestions.push(
      "Some attached documents may be stale or close to expiring. Review the warnings above before you submit.",
    );
  }

  if (assistantSuggestions.length === 0) {
    assistantSuggestions.push(
      "No major issues detected. Double-check embassy or landlord instructions before you submit.",
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <div className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-10">
        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-400">
              Pack
            </p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight">
              {pack.name}
            </h1>
            {pack.purpose && (
              <p className="mt-1 text-sm text-slate-400">{pack.purpose}</p>
            )}
            <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] text-slate-400">
              <span
                className="inline-flex items-center rounded-full border border-slate-700 bg-slate-900 px-2 py-1 text-[11px] font-medium"
              >
                Status: {pack.status.replace(/_/g, " ")}
              </span>
              <span>
                Created:{" "}
                {new Date(pack.createdAt).toLocaleDateString(undefined, {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </span>
              {pack.submittedAt && (
                <span>
                  Submitted:{" "}
                  {new Date(pack.submittedAt).toLocaleDateString(undefined, {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </span>
              )}
              {pack.approvedAt && (
                <span>
                  Approved:{" "}
                  {new Date(pack.approvedAt).toLocaleDateString(undefined, {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </span>
              )}
              {pack.rejectedAt && (
                <span>
                  Rejected:{" "}
                  {new Date(pack.rejectedAt).toLocaleDateString(undefined, {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </span>
              )}
            </div>
          </div>
          <div className="flex flex-col items-start gap-2 text-sm sm:items-end">
            <span className="rounded-full bg-slate-900 px-4 py-2 text-xs font-medium text-slate-200">
              Readiness: {readiness}%
            </span>
            <a
              href={`/dashboard/packs/${pack.id}/export`}
              className="inline-flex items-center rounded-full bg-sky-600 px-4 py-2 text-xs font-medium text-white hover:bg-sky-500"
            >
              Export pack (.zip)
            </a>
            {warnings.size > 0 && (
              <div className="w-full max-w-sm rounded-md border border-amber-500/60 bg-amber-950/40 p-2 text-left text-[11px] text-amber-100">
                <p className="mb-1 font-semibold uppercase tracking-wide">
                  Warnings
                </p>
                <ul className="space-y-1">
                  {Array.from(warnings).map((warning) => (
                    <li key={warning}>• {warning}</li>
                  ))}
                </ul>
              </div>
            )}
            <form
              action={updatePackStatus}
              className="flex flex-col gap-2 text-xs sm:items-end"
            >
              <div className="flex flex-wrap items-center gap-2">
                <input type="hidden" name="packId" value={pack.id} />
                <label className="text-[11px] font-medium text-slate-300">
                  Status:
                </label>
                <select
                  name="status"
                  defaultValue={pack.status}
                  className="rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-[11px] outline-none ring-0 focus:border-sky-500"
                >
                  <option value="DRAFT">Draft</option>
                  <option value="READY_TO_SUBMIT">Ready to submit</option>
                  <option value="SUBMITTED">Submitted</option>
                  <option value="APPROVED">Approved</option>
                  <option value="REJECTED">Rejected</option>
                </select>
                <button
                  type="submit"
                  className="rounded-full bg-slate-800 px-3 py-1 text-[11px] font-medium text-slate-100 hover:bg-slate-700"
                >
                  Update
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <label className="text-[11px] font-medium text-slate-300">
                  Target submission date:
                </label>
                <input
                  type="date"
                  name="targetSubmissionDate"
                  defaultValue={
                    pack.targetSubmissionDate
                      ? new Date(pack.targetSubmissionDate)
                          .toISOString()
                          .slice(0, 10)
                      : ""
                  }
                  className="rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-[11px] outline-none ring-0 focus:border-sky-500"
                />
                <label className="text-[11px] font-medium text-slate-300">
                  Remind
                </label>
                <input
                  type="number"
                  name="submissionReminderDays"
                  min={1}
                  defaultValue={pack.submissionReminderDays ?? 7}
                  className="w-16 rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-[11px] outline-none ring-0 focus:border-sky-500"
                />
                <span className="text-[11px] text-slate-400">days before</span>
              </div>
            </form>
            <form
              action={savePackAsTemplate}
              className="flex flex-col gap-1 text-xs sm:items-end"
            >
              <input type="hidden" name="packId" value={pack.id} />
              <input
                name="templateName"
                placeholder="Template name (optional)"
                className="w-full rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-xs outline-none ring-0 placeholder:text-slate-500 focus:border-sky-500 sm:w-56"
              />
              <button
                type="submit"
                className="inline-flex items-center rounded-full border border-sky-600 px-3 py-1 text-[11px] font-medium text-sky-300 hover:bg-sky-600/10"
              >
                Save as template
              </button>
            </form>
            <p className="text-xs text-slate-500">
              Based on attached documents vs. required counts.
            </p>
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-[minmax(0,1.8fr)_minmax(0,1.2fr)]">
          <div className="space-y-4">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
              Requirements
            </h2>
            <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
              {requirementsWithCounts.length === 0 ? (
                <p className="text-sm text-slate-400">
                  Start by listing what this pack needs: passport, bank
                  statement, employment letter, etc.
                </p>
              ) : (
                <ul className="space-y-3 text-sm">
                  {requirementsWithCounts.map(
                    ({ requirement, linked, attachedCount, effectiveAttachedCount, missingCount, availableDocuments, commentsForRequirement }) => (
                      <li
                        key={requirement.id}
                        className="space-y-2 rounded-md border border-slate-800 bg-slate-950/40 p-3"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="font-medium text-slate-100">
                              {requirement.label}
                            </p>
                            <p className="text-xs text-slate-500">
                              {requirement.category
                                .toLowerCase()
                                .replace(/_/g, " ")
                                .replace(/^\w/, (c) => c.toUpperCase())}
                              {" • "}
                              {requirement.isOptional
                                ? "Optional"
                                : "Required"}
                              {` • Needs ${requirement.requiredCount} file${
                                requirement.requiredCount > 1 ? "s" : ""
                              }`}
                              {requirement.priority > 0 && (
                                <>
                                  {" • "}
                                  <span
                                    className={
                                      requirement.priority === 2
                                        ? "text-red-400"
                                        : "text-amber-400"
                                    }
                                  >
                                    {requirement.priority === 2
                                      ? "Critical"
                                      : "Important"}
                                  </span>
                                </>
                              )}
                              {requirement.maxAgeDays && (
                                <> • Valid {requirement.maxAgeDays} days</>
                              )}
                            </p>
                          </div>
                          <div className="text-right text-xs text-slate-400">
                            <p>
                              Attached (valid): {effectiveAttachedCount} /{" "}
                              {requirement.requiredCount}
                            </p>
                            {attachedCount > effectiveAttachedCount && (
                              <p className="text-amber-400">
                                Some attached documents may be outdated.
                              </p>
                            )}
                            {!requirement.isOptional && missingCount > 0 && (
                              <p className="text-amber-400">
                                {missingCount} still missing
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="space-y-2">
                          {linked.length === 0 ? (
                            <p className="text-xs text-slate-500">
                              No documents linked yet.
                            </p>
                          ) : (
                            <div className="flex flex-wrap gap-1">
                              {linked.map((link) => (
                                <span
                                  key={link.id}
                                  className="inline-flex items-center rounded-full bg-slate-800 px-2 py-1 text-xs text-slate-200"
                                >
                                  {link.document.title}
                                </span>
                              ))}
                            </div>
                          )}

                          {availableDocuments.length === 0 ? (
                            <p className="text-xs text-slate-500">
                              No unused documents of this type yet. Upload more
                              on the main dashboard.
                            </p>
                          ) : (
                            <form
                              action={linkDocumentToRequirement}
                              className="flex flex-wrap gap-2 text-xs"
                            >
                              <select
                                name="documentId"
                                className="max-w-xs flex-1 rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-xs outline-none ring-0 focus:border-sky-500"
                              >
                                {availableDocuments.map((doc) => (
                                  <option key={doc.id} value={doc.id}>
                                    {doc.title}
                                  </option>
                                ))}
                              </select>
                              <input type="hidden" name="packId" value={pack.id} />
                              <input
                                type="hidden"
                                name="requirementId"
                                value={requirement.id}
                              />
                              <button
                                type="submit"
                                className="rounded-md bg-sky-600 px-3 py-1 text-xs font-medium text-white hover:bg-sky-500"
                              >
                                Link document
                              </button>
                            </form>
                          )}

                          <div className="mt-2 space-y-1 rounded-md border border-slate-800 bg-slate-950/60 p-2">
                            <p className="text-[11px] font-medium text-slate-300">
                              Comments
                            </p>
                            {commentsForRequirement.length === 0 ? (
                              <p className="text-[11px] text-slate-500">
                                No comments yet.
                              </p>
                            ) : (
                              <ul className="space-y-1 text-[11px] text-slate-200">
                                {commentsForRequirement.map((comment) => (
                                  <li key={comment.id}>
                                    <span className="text-slate-400">
                                      {comment.authorEmail ?? "Someone"}:
                                    </span>{" "}
                                    {comment.content}
                                  </li>
                                ))}
                              </ul>
                            )}
                            <form
                              action={addComment}
                              className="mt-1 flex flex-col gap-1 text-[11px]"
                            >
                              <input
                                type="hidden"
                                name="packId"
                                value={pack.id}
                              />
                              <input
                                type="hidden"
                                name="requirementId"
                                value={requirement.id}
                              />
                              <textarea
                                name="content"
                                rows={2}
                                placeholder="Add a note for yourself or your agent…"
                                className="w-full rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-[11px] outline-none ring-0 placeholder:text-slate-500 focus:border-sky-500"
                              />
                              <div className="flex justify-end">
                                <button
                                  type="submit"
                                  className="rounded-full bg-slate-800 px-3 py-1 text-[11px] font-medium text-slate-100 hover:bg-slate-700"
                                >
                                  Comment
                                </button>
                              </div>
                            </form>
                          </div>
                        </div>
                      </li>
                    ),
                  )}
                </ul>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
              Add requirement
            </h2>
            <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
              <form action={addPackRequirement} className="space-y-3">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-slate-300">
                    Label
                  </label>
                  <input
                    name="label"
                    placeholder="e.g. 6 months bank statement"
                    className="w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none ring-0 placeholder:text-slate-500 focus:border-sky-500"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-slate-300">
                    Type
                  </label>
                  <select
                    name="category"
                    className="w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none ring-0 focus:border-sky-500"
                    required
                  >
                    <option value="">Choose type</option>
                    {DOCUMENT_CATEGORIES.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-slate-300">
                      How many files?
                    </label>
                    <input
                      type="number"
                      name="requiredCount"
                      min={1}
                      defaultValue={1}
                      className="w-24 rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none ring-0 focus:border-sky-500"
                    />
                  </div>
                  <div className="flex items-end space-x-2">
                    <input
                      id="isOptional"
                      type="checkbox"
                      name="isOptional"
                        className="h-4 w-4 rounded border-slate-700 bg-slate-900 text-sky-500 focus:ring-sky-500"
                      />
                      <label
                        htmlFor="isOptional"
                        className="text-xs text-slate-300"
                      >
                        Optional
                      </label>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="space-y-1">
                      <label className="text-xs font-medium text-slate-300">
                        Priority
                      </label>
                      <select
                        name="priority"
                        defaultValue="0"
                        className="w-32 rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none ring-0 focus:border-sky-500"
                      >
                        <option value="0">Normal</option>
                        <option value="1">Important</option>
                        <option value="2">Critical</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-medium text-slate-300">
                        Valid for (days)
                      </label>
                      <input
                        type="number"
                        name="maxAgeDays"
                        min={1}
                        placeholder="e.g. 30"
                        className="w-32 rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none ring-0 focus:border-sky-500"
                      />
                    </div>
                  </div>
                <input type="hidden" name="packId" value={pack.id} />
                <button
                  type="submit"
                  className="inline-flex items-center rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-500"
                >
                  Save requirement
                </button>
              </form>
              <p className="text-xs text-slate-500">
                Tip: mirror real checklists from embassies, agents or landlords
                so you never scramble for documents again.
              </p>
            </div>

            <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
              <h2 className="text-sm font-semibold text-slate-200">
                Share with others
              </h2>
              <form action={createPackShare} className="space-y-2 text-xs">
                <input type="hidden" name="packId" value={pack.id} />
                <div className="space-y-1">
                  <label className="text-[11px] font-medium text-slate-300">
                    Recipient email
                  </label>
                  <input
                    name="email"
                    type="email"
                    placeholder="agent@example.com"
                    className="w-full rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-xs outline-none ring-0 placeholder:text-slate-500 focus:border-sky-500"
                    required
                  />
                </div>
                <div className="flex gap-2">
                  <div className="flex-1 space-y-1">
                    <label className="text-[11px] font-medium text-slate-300">
                      Role
                    </label>
                    <select
                      name="role"
                      className="w-full rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-xs outline-none ring-0 focus:border-sky-500"
                    >
                      <option value="VIEWER">View only</option>
                      <option value="CONTRIBUTOR">Upload & comment</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-medium text-slate-300">
                      Expires in (days)
                    </label>
                    <input
                      name="expiresInDays"
                      type="number"
                      min={1}
                      placeholder="e.g. 30"
                      className="w-24 rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-xs outline-none ring-0 focus:border-sky-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-medium text-slate-300">
                      Max downloads
                    </label>
                    <input
                      name="maxDownloads"
                      type="number"
                      min={1}
                      placeholder="∞"
                      className="w-24 rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-xs outline-none ring-0 focus:border-sky-500"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="mt-1 inline-flex items-center rounded-full bg-sky-600 px-4 py-1.5 text-[11px] font-medium text-white hover:bg-sky-500"
                >
                  Create share link
                </button>
              </form>

              <div className="space-y-1">
                <p className="text-[11px] font-medium text-slate-300">
                  Active links
                </p>
                {pack.shares.length === 0 ? (
                  <p className="text-[11px] text-slate-500">
                    No share links yet.
                  </p>
                ) : (
                  <ul className="space-y-1 text-[11px] text-slate-200">
                    {pack.shares.map((share) => (
                      <li
                        key={share.id}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-slate-800 bg-slate-950/60 px-2 py-1"
                      >
                        <div className="space-y-0.5">
                          <p>
                            {share.email} •{" "}
                            {share.role === "CONTRIBUTOR"
                              ? "Upload & comment"
                              : "View only"}
                          </p>
                          <p className="text-[10px] text-slate-500">
                            Link:{" "}
                            <span className="font-mono">
                              /share/{share.token}
                            </span>
                          </p>
                          <p className="text-[10px] text-slate-500">
                            Downloads: {share.downloadCount}
                            {share.maxDownloads
                              ? ` / ${share.maxDownloads}`
                              : ""}
                            {share.expiresAt && (
                              <> • Expires {share.expiresAt.toDateString()}</>
                            )}
                          </p>
                        </div>
                        {!share.revokedAt && (
                          <form action={revokePackShare}>
                            <input
                              type="hidden"
                              name="shareId"
                              value={share.id}
                            />
                            <button
                              type="submit"
                              className="rounded-full border border-red-500 px-3 py-1 text-[10px] font-medium text-red-300 hover:bg-red-500/10"
                            >
                              Revoke
                            </button>
                          </form>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
