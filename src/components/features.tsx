import {
  Brain,
  Clock,
  FileText,
  FolderOpen,
  Lock,
  RefreshCw,
  Share2,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "Smart Organization",
    description: "AI automatically categorizes your documents, extracts key details, and suggests the right packs.",
    color: "emerald",
  },
  {
    icon: FolderOpen,
    title: "Pack Templates",
    description:
      "Pre-built templates for visa applications, job applications, rentals, and loans. Create custom templates too.",
    color: "sky",
  },
  {
    icon: Share2,
    title: "Secure Sharing",
    description: "Share packs via encrypted links with expiry dates, download limits, and activity tracking.",
    color: "violet",
  },
  {
    icon: FileText,
    title: "Document Intelligence",
    description: "OCR extracts text from PDFs and images. Auto-detect issuers, dates, and amounts.",
    color: "emerald",
  },
  {
    icon: Lock,
    title: "Bank-Level Security",
    description: "AES-256 encryption at rest, TLS 1.3 in transit. Your documents are safer than in a filing cabinet.",
    color: "sky",
  },
  {
    icon: Clock,
    title: "Expiry Alerts",
    description: "Never miss a renewal. Get notified before documents expire or submission deadlines approach.",
    color: "violet",
  },
  {
    icon: Sparkles,
    title: "Version Control",
    description: "Upload updated versions without losing history. See what changed and when.",
    color: "emerald",
  },
  {
    icon: RefreshCw,
    title: "Reusable Packs",
    description: "Apply for multiple visas or jobs? Reuse packs with one click, just update what changed.",
    color: "sky",
  },
] as const;

export function Features() {
  return (
    <section id="features" className="relative overflow-hidden py-24 md:py-32">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background via-secondary/20 to-background" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-16 max-w-3xl text-center md:mb-20">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-400">
            <Sparkles className="h-4 w-4" />
            <span>Features</span>
          </div>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            Everything you need to
            <br />
            <span className="bg-gradient-to-r from-emerald-400 to-sky-400 bg-clip-text text-transparent">
              manage your documents
            </span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground text-pretty">
            From intelligent organization to secure sharing, ProofPack handles the complexity so you can focus on what
            matters.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group relative rounded-2xl border border-border/50 bg-card p-6 shadow-sm transition-all duration-300 hover:border-border hover:shadow-xl hover:shadow-black/10"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div
                className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl transition-transform group-hover:scale-110 ${
                  feature.color === "emerald"
                    ? "bg-emerald-500/10"
                    : feature.color === "sky"
                      ? "bg-sky-500/10"
                      : "bg-violet-500/10"
                }`}
              >
                <feature.icon
                  className={`h-6 w-6 ${
                    feature.color === "emerald"
                      ? "text-emerald-400"
                      : feature.color === "sky"
                        ? "text-sky-400"
                        : "text-violet-400"
                  }`}
                />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-foreground">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
              <div
                className={`absolute inset-0 -z-10 rounded-2xl opacity-0 blur-xl transition-opacity group-hover:opacity-100 ${
                  feature.color === "emerald"
                    ? "bg-emerald-500/5"
                    : feature.color === "sky"
                      ? "bg-sky-500/5"
                      : "bg-violet-500/5"
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
