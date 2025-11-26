import Link from "next/link";
import { ArrowRight, Clock, Shield, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTA() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-sky-500/5 to-violet-500/10" />
        <div className="absolute left-1/2 top-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="mb-6 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
          Ready to organize your
          <br />
          <span className="bg-gradient-to-r from-emerald-400 to-sky-400 bg-clip-text text-transparent">
            document chaos?
          </span>
        </h2>

        <p className="text-md mx-auto mb-10 max-w-2xl text-pretty text-muted-foreground sm:text-lg">
          Join thousands of professionals who trust ProofPack for their visa applications, job searches, and more. Start
          free, upgrade when you need to.
        </p>

        <div className="mb-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            size="lg"
            className="h-14 w-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 px-10 text-lg text-white shadow-xl shadow-emerald-500/25 transition-all hover:from-emerald-600 hover:to-emerald-700 hover:shadow-emerald-500/40 sm:w-auto"
            asChild
          >
            <Link href="/register">
              Get started free
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-emerald-500" />
            <span>No credit card required</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-emerald-500" />
            <span>5 free packs included</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-emerald-500" />
            <span>Setup in under 2 minutes</span>
          </div>
        </div>
      </div>
    </section>
  );
}
