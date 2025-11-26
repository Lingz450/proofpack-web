import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { addComment, uploadDocument } from "@/app/dashboard/actions";

type PageProps = {
  params: Promise<{
    token: string;
  }>;
};

export default async function SharePage(props: PageProps) {
  const params = await props.params;
  const now = new Date();

  const share = await prisma.packShare.findFirst({
    where: { token: params.token },
    include: {
      pack: {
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
          comments: {
            include: {
              requirement: true,
            },
            orderBy: { createdAt: "asc" },
          },
        },
      },
    },
  });

  if (
    !share ||
    share.revokedAt ||
    (share.expiresAt && share.expiresAt < now)
  ) {
    notFound();
  }

  await prisma.shareActivity.create({
    data: {
      shareId: share.id,
      type: "VIEW",
      context: null,
    },
  });

  const pack = share.pack;

  const requirementsWithCounts = pack.requirements.map((requirement) => {
    const linked = pack.documents.filter(
      (link) => link.requirementId === requirement.id,
    );

    const requirementComments = pack.comments.filter(
      (comment) => comment.requirementId === requirement.id,
    );

    return {
      requirement,
      linked,
      commentsForRequirement: requirementComments,
    };
  });

  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <div className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-10">
        <header className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-400">
            Shared pack
          </p>
          <h1 className="text-2xl font-semibold tracking-tight">
            {pack.name}
          </h1>
          {pack.purpose && (
            <p className="text-sm text-slate-400">{pack.purpose}</p>
          )}
          <p className="text-xs text-slate-500">
            Shared with <span className="font-medium">{share.email}</span>{" "}
            ({share.role === "CONTRIBUTOR" ? "can comment & upload" : "view only"}
            ).
          </p>
        </header>

        <section className="space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
            Requirements
          </h2>
          <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-sm">
            <ul className="space-y-3">
              {requirementsWithCounts.map(
                ({ requirement, linked, commentsForRequirement }) => (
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
                          {requirement.isOptional ? "Optional" : "Required"}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {linked.length === 0 ? (
                        <p className="text-xs text-slate-500">
                          No documents linked yet.
                        </p>
                      ) : (
                        <ul className="space-y-1 text-xs text-slate-200">
                          {linked.map((link) => (
                            <li key={link.id}>
                              {link.document.title}{" "}
                              <span className="text-slate-500">
                                ({link.document.category
                                  .toLowerCase()
                                  .replace(/_/g, " ")
                                  .replace(/^\w/, (c) => c.toUpperCase())}
                                )
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {share.role === "CONTRIBUTOR" && (
                        <form
                          action={uploadDocument}
                          className="flex flex-wrap items-center gap-2 text-xs"
                          encType="multipart/form-data"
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
                          <label className="text-[11px] font-medium text-slate-300">
                            Upload for this requirement:
                          </label>
                          <input
                            type="file"
                            name="file"
                            required
                            className="max-w-xs flex-1 text-xs text-slate-200 file:mr-2 file:rounded-md file:border-0 file:bg-sky-600 file:px-2 file:py-1 file:text-[11px] file:font-medium file:text-white hover:file:bg-sky-500"
                          />
                          <button
                            type="submit"
                            className="rounded-full bg-slate-800 px-3 py-1 text-[11px] font-medium text-slate-100 hover:bg-slate-700"
                          >
                            Upload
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
                          <input
                            type="hidden"
                            name="shareToken"
                            value={share.token}
                          />
                          <textarea
                            name="content"
                            rows={2}
                            placeholder="Add a comment for this requirement…"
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
          </div>
        </section>
      </div>
    </main>
  );
}

