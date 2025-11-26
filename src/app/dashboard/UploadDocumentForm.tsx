"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { uploadDocument } from "./actions";

type DocumentFormState = {
  ok: boolean;
  message: string;
};

const initialState: DocumentFormState = {
  ok: false,
  message: "",
};

async function uploadDocumentAction(
  _prevState: DocumentFormState,
  formData: FormData,
): Promise<DocumentFormState> {
  try {
    await uploadDocument(formData);
    return { ok: true, message: "Document saved to vault." };
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Something went wrong while saving the document.";
    return { ok: false, message };
  }
}

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      className="group relative inline-flex items-center gap-2 overflow-hidden rounded-lg bg-gradient-to-r from-sky-600 to-sky-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-sky-500/30 transition-all hover:shadow-xl hover:shadow-sky-500/40 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:shadow-lg"
      disabled={pending}
      aria-disabled={pending}
    >
      {pending ? (
        <>
          <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          <span>Saving…</span>
        </>
      ) : (
        <>
          <svg className="h-4 w-4 transition-transform group-hover:scale-110" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
          </svg>
          <span>Save to vault</span>
        </>
      )}
    </button>
  );
}

export function UploadDocumentForm({
  categories,
}: {
  categories: { value: string; label: string }[];
}) {
  const [state, formAction] = useActionState(uploadDocumentAction, initialState);

  return (
    <form
      action={formAction}
      className="group space-y-5 rounded-xl border border-slate-700/50 bg-gradient-to-br from-slate-900/80 to-slate-900/40 p-6 shadow-xl backdrop-blur-sm hover:border-slate-700"
      aria-describedby="upload-document-status"
    >
      {state.message && (
        <div
          id="upload-document-status"
          role="status"
          aria-live="polite"
          className={`flex items-center gap-2 rounded-lg border px-4 py-3 text-sm ${
            state.ok 
              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400" 
              : "border-red-500/30 bg-red-500/10 text-red-400"
          }`}
        >
          <svg className="h-5 w-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {state.ok ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            )}
          </svg>
          <span>{state.message}</span>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <label
            htmlFor="document-title"
            className="flex items-center gap-2 text-sm font-medium text-slate-200"
          >
            <svg className="h-4 w-4 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
            </svg>
            Title
          </label>
          <input
            id="document-title"
            name="title"
            placeholder="e.g. GTB statement May 2025"
            className="w-full rounded-lg border border-slate-700/50 bg-slate-950/50 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 transition-all focus:border-sky-500 focus:bg-slate-950 focus:ring-2 focus:ring-sky-500/20 focus:outline-none"
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="document-category"
            className="flex items-center gap-2 text-sm font-medium text-slate-200"
          >
            <svg className="h-4 w-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
            </svg>
            Type
          </label>
          <div className="relative">
            <select
              id="document-category"
              name="category"
              className="w-full appearance-none rounded-lg border border-slate-700/50 bg-slate-950/50 px-4 py-2.5 pr-10 text-sm text-slate-100 transition-all focus:border-sky-500 focus:bg-slate-950 focus:ring-2 focus:ring-sky-500/20 focus:outline-none"
            >
              <option value="">Let ProofPack detect it</option>
              {categories.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <svg className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="document-description"
          className="flex items-center gap-2 text-sm font-medium text-slate-200"
        >
          <svg className="h-4 w-4 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
          </svg>
          Description
          <span className="text-xs font-normal text-slate-500">(Optional)</span>
        </label>
        <textarea
          id="document-description"
          name="description"
          rows={3}
          placeholder="e.g. 'For UK work visa' or 'Salary account'"
          className="w-full resize-none rounded-lg border border-slate-700/50 bg-slate-950/50 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 transition-all focus:border-sky-500 focus:bg-slate-950 focus:ring-2 focus:ring-sky-500/20 focus:outline-none"
        />
      </div>

      <div className="space-y-2">
        <label
          htmlFor="document-file"
          className="flex items-center gap-2 text-sm font-medium text-slate-200"
        >
          <svg className="h-4 w-4 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          File
        </label>
        <label
          htmlFor="document-file"
          className="group/file flex cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-slate-700/50 bg-slate-950/30 px-4 py-6 transition-all hover:border-sky-500/50 hover:bg-slate-950/50"
        >
          <div className="text-center">
            <svg className="mx-auto h-8 w-8 text-slate-500 transition-colors group-hover/file:text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            <p className="mt-2 text-sm text-slate-400">
              <span className="font-medium text-sky-400 group-hover/file:text-sky-300">Click to upload</span> or drag and drop
            </p>
            <p className="mt-1 text-xs text-slate-500">PDF, PNG, JPG, DOCX (max 50MB)</p>
          </div>
          <input
            id="document-file"
            type="file"
            name="file"
            required
            className="sr-only"
            accept=".pdf,.png,.jpg,.jpeg,.doc,.docx,.xls,.xlsx"
          />
        </label>
      </div>

      <SubmitButton />
    </form>
  );
}

