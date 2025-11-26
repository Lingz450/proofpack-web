"use client";

import { useForm } from "react-hook-form";
import * as z from "zod";

const schema = z.object({
  apiKey: z.string().min(5, "Provide a valid API key"),
});

type IntegrationFormProps = {
  label: string;
  description: string;
  icon: React.ReactNode;
  placeholder: string;
  onConnect: (values: z.infer<typeof schema>) => Promise<void>;
};

export function IntegrationForm({ label, description, icon, placeholder, onConnect }: IntegrationFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<z.infer<typeof schema>>();

  const onSubmit = async (values: z.infer<typeof schema>) => {
    await onConnect(values);
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-2xl border border-border/60 bg-background/60 p-4 shadow-lg shadow-black/20"
    >
      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-secondary/60 p-2 text-muted-foreground">{icon}</div>
        <div>
          <p className="font-semibold text-foreground">{label}</p>
          <p className="text-xs text-muted-foreground">{description}</p>
        </div>
      </div>

      <div className="mt-4 space-y-2">
        <input
          {...register("apiKey", { required: true, minLength: 5 })}
          placeholder={placeholder}
          className="w-full rounded-xl border border-border/60 bg-background/50 px-3 py-2 text-sm text-foreground"
        />
        {errors.apiKey && (
          <p className="text-xs text-red-400">{errors.apiKey.message ?? "API key is required"}</p>
        )}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-xl bg-gradient-to-r from-emerald-500 to-sky-500 px-4 py-2 text-sm font-medium text-white transition hover:shadow-emerald-500/40 disabled:opacity-50"
        >
          {isSubmitting ? "Connecting…" : "Connect"}
        </button>
      </div>
    </form>
  );
}
