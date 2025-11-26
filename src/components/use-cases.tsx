import { Briefcase, Building2, Home, Plane } from "lucide-react";

const useCases = [
  {
    icon: Plane,
    title: "Visa Applications",
    description:
      "Schengen, US, UK, Canada, Australia visas require extensive documentation. Templates ensure you don't miss anything.",
    documents: ["Passport", "Bank Statements", "Employment Letter", "Travel Insurance", "Itinerary"],
    gradient: "from-emerald-500 to-emerald-600",
  },
  {
    icon: Briefcase,
    title: "Job Applications",
    description: "From references to certifications, keep everything ready for dream opportunities.",
    documents: ["Resume/CV", "Degree Certificates", "Reference Letters", "ID Proof", "Portfolio"],
    gradient: "from-sky-500 to-sky-600",
  },
  {
    icon: Home,
    title: "Rental Applications",
    description: "Landlords want proof of income, employment, and identity. Stand out with organized packs.",
    documents: ["Payslips", "Employment Contract", "Bank Statements", "ID Documents", "References"],
    gradient: "from-violet-500 to-violet-600",
  },
  {
    icon: Building2,
    title: "Loan Applications",
    description: "Mortgages, car loans, and personal loans need extensive financial documentation.",
    documents: ["Tax Returns", "Bank Statements", "Property Documents", "Income Proof", "Credit Report"],
    gradient: "from-amber-500 to-orange-600",
  },
] as const;

export function UseCases() {
  return (
    <section id="use-cases" className="relative overflow-hidden py-24 md:py-32">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background via-secondary/20 to-background" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-16 max-w-3xl text-center md:mb-20">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-400">
            <span>Use Cases</span>
          </div>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            One locker for
            <br />
            <span className="bg-gradient-to-r from-violet-400 to-emerald-400 bg-clip-text text-transparent">
              every life milestone
            </span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground text-pretty">
            Whether you're traveling the world or settling down, ProofPack has templates for every major document-heavy
            process.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {useCases.map((useCase) => (
            <div
              key={useCase.title}
              className="group relative overflow-hidden rounded-3xl border border-border/50 bg-card p-8 transition-all duration-300 hover:border-border"
            >
              <div
                className={`absolute inset-0 opacity-0 transition-opacity group-hover:opacity-5 bg-gradient-to-br ${useCase.gradient}`}
              />
              <div className="relative">
                <div className="mb-6 flex items-start gap-4">
                  <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${useCase.gradient} text-white shadow-lg`}>
                    <useCase.icon className="h-7 w-7" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">{useCase.title}</h3>
                    <p className="text-sm text-muted-foreground">{useCase.description}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {useCase.documents.map((doc) => (
                    <span key={doc} className="rounded-lg border border-border/50 bg-secondary/50 px-3 py-1.5 text-sm text-muted-foreground">
                      {doc}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
