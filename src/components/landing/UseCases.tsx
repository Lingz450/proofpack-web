const useCases = [
  {
    icon: (
      <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
    title: "Visa Applications",
    description: "Schengen, US, UK, Canada, Australia visas require extensive documentation. Templates ensure you don't miss anything.",
    documents: ["Passport", "Bank Statements", "Employment Letter", "Travel Insurance", "Itinerary"],
    gradient: "from-emerald-500 to-emerald-600",
  },
  {
    icon: (
      <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: "Job Applications",
    description: "From references to certifications, keep everything ready for dream opportunities.",
    documents: ["Resume/CV", "Degree Certificates", "Reference Letters", "ID Proof", "Portfolio"],
    gradient: "from-sky-500 to-sky-600",
  },
  {
    icon: (
      <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
    title: "Rental Applications",
    description: "Landlords want proof of income, employment, and identity. Stand out with organized packs.",
    documents: ["Payslips", "Employment Contract", "Bank Statements", "ID Documents", "References"],
    gradient: "from-violet-500 to-violet-600",
  },
  {
    icon: (
      <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    title: "Loan Applications",
    description: "Mortgages, car loans, and personal loans need extensive financial documentation.",
    documents: ["Tax Returns", "Bank Statements", "Property Documents", "Income Proof", "Credit Report"],
    gradient: "from-amber-500 to-orange-600",
  },
];

export function UseCases() {
  return (
    <section id="use-cases" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background via-secondary/20 to-background" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium mb-6">
            <span>Use Cases</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6 text-balance">
            One locker for
            <br />
            <span className="bg-gradient-to-r from-violet-400 to-emerald-400 bg-clip-text text-transparent">
              every life milestone
            </span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Whether you're traveling the world or settling down, ProofPack has templates for every major document-heavy process.
          </p>
        </div>

        {/* Use Cases Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {useCases.map((useCase) => (
            <div
              key={useCase.title}
              className="group relative p-8 rounded-3xl bg-card border border-border/50 hover:border-border transition-all duration-300 overflow-hidden"
            >
              {/* Gradient Background */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${useCase.gradient} opacity-0 group-hover:opacity-5 transition-opacity`}
              />

              <div className="relative">
                {/* Icon & Title */}
                <div className="flex items-start gap-4 mb-6">
                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${useCase.gradient} flex items-center justify-center shadow-lg`}
                  >
                    {useCase.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-1">{useCase.title}</h3>
                    <p className="text-sm text-muted-foreground">{useCase.description}</p>
                  </div>
                </div>

                {/* Document Tags */}
                <div className="flex flex-wrap gap-2">
                  {useCase.documents.map((doc) => (
                    <span
                      key={doc}
                      className="px-3 py-1.5 rounded-lg bg-secondary/50 text-sm text-muted-foreground border border-border/50"
                    >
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

