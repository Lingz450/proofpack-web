import { getDashboardData, uploadDocument, createPack } from "./actions";

const DOCUMENT_CATEGORIES = [
  { value: "BANK_STATEMENT", label: "Bank statement" },
  { value: "PAYSLIP", label: "Payslip" },
  { value: "EMPLOYMENT_LETTER", label: "Employment letter" },
  { value: "TAX_DOCUMENT", label: "Tax document" },
  { value: "SCHOOL_CERTIFICATE", label: "School certificate" },
  { value: "IDENTITY_DOCUMENT", label: "ID / Passport" },
  { value: "UTILITY_BILL", label: "Utility bill" },
  { value: "BUSINESS_REGISTRATION", label: "Business registration" },
  { value: "REFERENCE_LETTER", label: "Reference letter" },
  { value: "RECEIPT", label: "Receipt / Invoice" },
  { value: "OTHER", label: "Other" },
] as const;

export default async function DashboardPage() {
  const { user, documents, packs } = await getDashboardData();

  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10">
        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">
              ProofPack Dashboard
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              All your life proofs in one calm, organized place.
            </p>
          </div>
          <div className="text-right text-xs text-slate-500">
            <p>Signed in as</p>
            <p className="font-medium text-slate-200">{user.email}</p>
          </div>
        </header>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <p className="text-xs font-medium text-slate-400">Total documents</p>
            <p className="mt-2 text-3xl font-semibold">{documents.length}</p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <p className="text-xs font-medium text-slate-400">Active packs</p>
            <p className="mt-2 text-3xl font-semibold">{packs.length}</p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <p className="text-xs font-medium text-slate-400">Readiness</p>
            <p className="mt-2 text-sm text-slate-300">
              Readiness scoring per pack coming next.
            </p>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1.2fr)]">
          <div className="space-y-4">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
              Upload documents
            </h2>
            <form
              action={uploadDocument}
              className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/60 p-4"
              encType="multipart/form-data"
            >
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-slate-300">
                    Title
                  </label>
                  <input
                    name="title"
                    placeholder="e.g. GTB statement May 2025"
                    className="w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none ring-0 placeholder:text-slate-500 focus:border-sky-500"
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
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-300">
                  Description
                </label>
                <textarea
                  name="description"
                  rows={2}
                  placeholder="Optional note, e.g. 'For UK work visa' or 'Salary account'."
                  className="w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none ring-0 placeholder:text-slate-500 focus:border-sky-500"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-300">
                  File
                </label>
                <input
                  type="file"
                  name="file"
                  required
                  className="block w-full text-sm text-slate-200 file:mr-4 file:rounded-md file:border-0 file:bg-sky-600 file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-white hover:file:bg-sky-500"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center rounded-md bg-sky-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-sky-500"
              >
                Save to vault
              </button>
            </form>

            <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-slate-200">
                  Your documents
                </h2>
                <p className="text-xs text-slate-500">
                  {documents.length === 0
                    ? "No documents yet"
                    : `${documents.length} stored`}
                </p>
              </div>
              <div className="space-y-2">
                {documents.length === 0 ? (
                  <p className="text-sm text-slate-500">
                    Upload your first bank statement, ID or employment letter to
                    start building your vault.
                  </p>
                ) : (
                  <ul className="space-y-2 text-sm">
                    {documents.map((doc) => (
                      <li
                        key={doc.id}
                        className="flex items-center justify-between rounded-md border border-slate-800 bg-slate-950/40 px-3 py-2"
                      >
                        <div>
                          <p className="font-medium text-slate-100">
                            {doc.title}
                          </p>
                          <p className="text-xs text-slate-500">
                            {doc.category
                              .toLowerCase()
                              .replace(/_/g, " ")
                              .replace(/^\w/, (c) => c.toUpperCase())}
                          </p>
                        </div>
                        <p className="text-xs text-slate-500">
                          {(doc.sizeBytes / 1024).toFixed(1)} KB
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
              Packs
            </h2>
            <form
              action={createPack}
              className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/60 p-4"
            >
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-300">
                  Pack name
                </label>
                <input
                  name="name"
                  placeholder="e.g. Canada Study Visa"
                  className="w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none ring-0 placeholder:text-slate-500 focus:border-sky-500"
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-300">
                  Purpose / notes
                </label>
                <textarea
                  name="purpose"
                  rows={2}
                  placeholder="Optional: 'Sept 2026 intake', 'Apartment in Lekki', etc."
                  className="w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none ring-0 placeholder:text-slate-500 focus:border-sky-500"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-500"
              >
                Create pack
              </button>
            </form>

            <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-slate-200">
                  Your packs
                </h2>
                <p className="text-xs text-slate-500">
                  {packs.length === 0
                    ? "No packs yet"
                    : `${packs.length} active`}
                </p>
              </div>
              <div className="space-y-2">
                {packs.length === 0 ? (
                  <p className="text-sm text-slate-500">
                    Create packs like &quot;UK Skilled Worker Visa&quot; or
                    &quot;First apartment&quot; and we&apos;ll help you track
                    readiness.
                  </p>
                ) : (
                  <ul className="space-y-2 text-sm">
                    {packs.map((pack) => (
                      <li
                        key={pack.id}
                        className="flex flex-col rounded-md border border-slate-800 bg-slate-950/40 px-3 py-2"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <p className="font-medium text-slate-100">
                              {pack.name}
                            </p>
                            {pack.purpose && (
                              <p className="text-xs text-slate-500">
                                {pack.purpose}
                              </p>
                            )}
                          </div>
                          <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">
                            Readiness: {pack.readinessScore}%
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-500">
                          Requirements, auto-matching and exports are coming
                          next.
                        </p>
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

