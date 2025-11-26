import Link from "next/link";
import { ArrowRight, Lock, Play, Shield, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-20 pt-32 md:pb-32 md:pt-40" id="hero">
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-sky-500/10 blur-3xl" />
        <div className="absolute left-1/2 top-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/5 blur-3xl" />
      </div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-8 inline-flex animate-fade-in items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-400">
            <Zap className="h-4 w-4" />
            <span>Trusted by 10,000+ professionals</span>
          </div>
          <h1 className="animate-fade-in-up text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
            Your evidence locker
            <br />
            <span className="bg-gradient-to-r from-emerald-400 via-sky-400 to-violet-400 bg-clip-text text-transparent">
              for real life
            </span>
          </h1>
          <p
            className="animate-fade-in-up text-pretty text-lg text-muted-foreground sm:text-xl"
            style={{ animationDelay: "0.1s" }}
          >
            Bundle your documents into reusable packs for visas, jobs, rentals, and loans. Smart organization, secure
            sharing, and intelligent document analysis.
          </p>

          <div
            className="mb-16 mt-8 flex flex-col items-center justify-center gap-4 animate-fade-in-up sm:flex-row"
            style={{ animationDelay: "0.2s" }}
          >
            <Button
              size="lg"
              className="h-12 w-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 px-8 text-base text-white shadow-xl shadow-emerald-500/25 transition-all hover:from-emerald-600 hover:to-emerald-700 hover:shadow-emerald-500/40 sm:w-auto"
              asChild
            >
              <Link href="/register">
                Get started free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-12 w-full rounded-full border-border/50 bg-transparent px-8 text-base hover:bg-secondary/50 sm:w-auto"
              asChild
            >
              <Link href="#demo">
                <Play className="mr-2 h-4 w-4" />
                Watch demo
              </Link>
            </Button>
          </div>

          <div
            className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground animate-fade-in-up"
            style={{ animationDelay: "0.3s" }}
          >
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-emerald-500" />
              <span>Bank-level encryption</span>
            </div>
            <div className="flex items-center gap-2">
              <Lock className="h-4 w-4 text-emerald-500" />
              <span>GDPR compliant</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-emerald-500" />
              <span>AI-powered analysis</span>
            </div>
          </div>
        </div>

        <div className="relative mt-20 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
          <div className="relative overflow-hidden rounded-2xl border border-border/50 shadow-2xl shadow-black/20">
            <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-emerald-500/20 via-transparent to-transparent" />
            <div className="relative bg-card p-1">
              <div className="overflow-hidden rounded-xl bg-gradient-to-b from-secondary/50 to-background">
                <div className="flex items-center gap-2 border-b border-border/50 bg-secondary/30 px-4 py-3">
                  <div className="flex gap-1.5">
                    <div className="h-3 w-3 rounded-full bg-red-500/80" />
                    <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
                    <div className="h-3 w-3 rounded-full bg-green-500/80" />
                  </div>
                  <div className="flex flex-1 justify-center">
                    <div className="rounded-md bg-background/50 px-4 py-1 font-mono text-xs text-muted-foreground">
                      app.proofpack.io/dashboard
                    </div>
                  </div>
                </div>

                <div className="space-y-6 p-6">
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { label: "Documents", value: "24", color: "text-emerald-400" },
                      { label: "Active Packs", value: "3", color: "text-sky-400" },
                      { label: "Readiness", value: "87%", color: "text-violet-400" },
                    ].map((stat) => (
                      <div key={stat.label} className="rounded-xl border border-border/30 bg-secondary/30 p-4">
                        <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
                        <div className="text-sm text-muted-foreground">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-3">
                    {[
                      { name: "Passport Scan.pdf", type: "ID Document", status: "Verified" },
                      { name: "Bank Statement Q4.pdf", type: "Financial", status: "Processing" },
                      { name: "Employment Letter.pdf", type: "Employment", status: "Verified" },
                    ].map((doc) => (
                      <div
                        key={doc.name}
                        className="flex items-center justify-between rounded-xl border border-border/30 bg-background/50 p-4"
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500/20 to-emerald-500/5">
                            <Shield className="h-5 w-5 text-emerald-500" />
                          </div>
                          <div>
                            <div className="text-sm font-medium text-foreground">{doc.name}</div>
                            <div className="text-xs text-muted-foreground">{doc.type}</div>
                          </div>
                        </div>
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                            doc.status === "Verified"
                              ? "bg-emerald-500/10 text-emerald-400"
                              : "bg-sky-500/10 text-sky-400"
                          }`}
                        >
                          {doc.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="animate-float absolute -left-4 top-1/4 hidden lg:block">
            <div className="glass glow-emerald rounded-2xl p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/20">
                  <Shield className="h-5 w-5 text-emerald-400" />
                </div>
                <div>
                  <div className="text-sm font-medium text-foreground">Auto-verified</div>
                  <div className="text-xs text-muted-foreground">Just now</div>
                </div>
              </div>
            </div>
          </div>

          <div className="animate-float absolute -right-4 top-1/3 hidden lg:block" style={{ animationDelay: "1s" }}>
            <div className="glass glow-sky rounded-2xl p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/20">
                  <Zap className="h-5 w-5 text-sky-400" />
                </div>
                <div>
                  <div className="text-sm font-medium text-foreground">Pack ready</div>
                  <div className="text-xs text-muted-foreground">Visa Application</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
