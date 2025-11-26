"use client";

import { useActionState, useState } from "react";
import { scheduleReminder } from "@/app/dashboard/actions";

type ReminderSchedulerProps = {
  documents: { id: string; title: string }[];
  packs: { id: string; name: string }[];
};

type ReminderState = {
  ok: boolean;
  message: string;
};

const initialState: ReminderState = {
  ok: false,
  message: "",
};

async function scheduleReminderAction(
  _prev: ReminderState,
  formData: FormData,
): Promise<ReminderState> {
  try {
    await scheduleReminder(formData);
    return { ok: true, message: "Reminder scheduled successfully." };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to schedule reminder.";
    return { ok: false, message };
  }
}

export function ReminderScheduler({ documents, packs }: ReminderSchedulerProps) {
  const [state, formAction] = useActionState(
    scheduleReminderAction,
    initialState,
  );
  const [targetType, setTargetType] = useState<"pack" | "document">("pack");

  const options = targetType === "pack" ? packs : documents;

  return (
    <section className="rounded-3xl border border-border/60 bg-card/60 p-6 shadow-2xl shadow-black/30 backdrop-blur-lg">
      <div className="mb-6 flex flex-col gap-1">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
          Automation
        </p>
        <h2 className="text-xl font-semibold text-foreground">
          Schedule reminders
        </h2>
        <p className="text-sm text-muted-foreground">
          Get email, SMS, or WhatsApp nudges for pack deadlines and document
          expiries.
        </p>
      </div>

      {state.message && (
        <div
          className={`mb-4 flex items-center gap-2 rounded-xl border px-4 py-3 text-sm ${
            state.ok
              ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
              : "border-red-500/40 bg-red-500/10 text-red-300"
          }`}
        >
          {state.message}
        </div>
      )}

      <form
        action={formAction}
        className="grid gap-4 md:grid-cols-2"
        key={targetType}
      >
        <input type="hidden" name="targetType" value={targetType} />

        <div className="flex flex-col gap-2">
          <label className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
            Reminder for
          </label>
          <div className="flex gap-2">
            {(["pack", "document"] as const).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setTargetType(type)}
                className={`flex-1 rounded-xl border px-4 py-2 text-sm transition ${
                  targetType === type
                    ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                    : "border-border/60 bg-background/60 text-muted-foreground"
                }`}
              >
                {type === "pack" ? "Pack" : "Document"}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
            Select {targetType === "pack" ? "pack" : "document"}
          </label>
          <select
            name="targetId"
            className="rounded-xl border border-border/60 bg-background/60 px-4 py-2 text-sm text-foreground"
            required
          >
            <option value="">Choose…</option>
            {options.map((item) => (
              <option key={item.id} value={item.id}>
                {"name" in item ? item.name : item.title}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
            Reminder type
          </label>
          <select
            name="type"
            className="rounded-xl border border-border/60 bg-background/60 px-4 py-2 text-sm text-foreground"
          >
            <option value="PACK_SUBMISSION">Pack submission</option>
            <option value="DOCUMENT_EXPIRY">Document expiry</option>
            <option value="WEEKLY_DIGEST">Weekly digest</option>
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
            Channel
          </label>
          <select
            name="channel"
            className="rounded-xl border border-border/60 bg-background/60 px-4 py-2 text-sm text-foreground"
          >
            <option value="EMAIL">Email</option>
            <option value="WHATSAPP">WhatsApp</option>
            <option value="PUSH">Push</option>
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
            Send on
          </label>
          <input
            type="datetime-local"
            name="dueAt"
            required
            className="rounded-xl border border-border/60 bg-background/60 px-4 py-2 text-sm text-foreground"
          />
        </div>

        <div className="md:col-span-2">
          <label className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
            Message
          </label>
          <textarea
            name="message"
            placeholder="e.g. Reminder to submit visa pack for UK trip."
            className="mt-2 w-full rounded-xl border border-border/60 bg-background/60 px-4 py-2 text-sm text-foreground"
            rows={3}
          />
        </div>

        <div className="md:col-span-2 flex justify-end">
          <button
            type="submit"
            className="rounded-xl bg-gradient-to-r from-emerald-500 to-sky-500 px-6 py-2 text-sm font-semibold text-white shadow-lg shadow-emerald-500/30 transition hover:shadow-emerald-500/40"
          >
            Schedule reminder
          </button>
        </div>
      </form>
    </section>
  );
}
