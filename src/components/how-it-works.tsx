import { CheckCircle, FolderPlus, Send, Upload } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: Upload,
    title: "Upload Documents",
    description: "Drag and drop your documents. Our AI automatically categorizes and extracts key information.",
  },
  {
    step: "02",
    icon: FolderPlus,
    title: "Create Packs",
    description: "Choose a template or build custom packs. Link documents to requirements and track readiness.",
  },
  {
    step: "03",
    icon: Send,
    title: "Share Securely",
    description: "Generate encrypted links with custom permissions. Recipients get organized, professional views.",
  },
  {
    step: "04",
    icon: CheckCircle,
    title: "Track & Reuse",
    description: "Monitor views and downloads. Reuse packs for future applications with one click.",
  },
] as const;

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-16 max-w-3xl text-center md:mb-20">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-sm font-medium text-violet-400">
            <span>How It Works</span>
          </div>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            From chaos to clarity
            <br />
            <span className="bg-gradient-to-r from-sky-400 to-violet-400 bg-clip-text text-transparent">
              in four simple steps
            </span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground text-pretty">
            No more scattered files or last-minute scrambles. ProofPack keeps everything organized and ready when you
            need it.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {steps.map((step, index) => (
            <div key={step.step} className="relative">
              {index < steps.length - 1 ? (
                <div className="absolute top-12 hidden h-px w-full bg-gradient-to-r from-border to-transparent lg:block" />
              ) : null}
              <div className="relative z-10">
                <div className="mb-4 text-6xl font-bold text-muted/10">{step.step}</div>
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-500/10 bg-gradient-to-br from-emerald-500/20 to-sky-500/20">
                  <step.icon className="h-7 w-7 text-emerald-400" />
                </div>
                <h3 className="mb-3 text-xl font-semibold text-foreground">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
