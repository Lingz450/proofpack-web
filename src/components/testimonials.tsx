import { Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "ProofPack saved me hours during my Schengen visa application. Everything was organized and ready to share instantly.",
    author: "Sarah Chen",
    role: "Software Engineer",
    avatar: "/professional-woman-portrait.png",
  },
  {
    quote:
      "As an HR consultant, I help clients with visa sponsorships daily. ProofPack templates have become essential to my workflow.",
    author: "Marcus Johnson",
    role: "Immigration Consultant",
    avatar: "/professional-man-portrait.png",
  },
  {
    quote: "Applied for 5 apartments in NYC last month. Having a ready-to-share pack made me stand out to landlords.",
    author: "Emma Wilson",
    role: "Marketing Director",
    avatar: "/business-woman-portrait.png",
  },
] as const;

export function Testimonials() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <h2 className="mb-6 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Loved by professionals worldwide</h2>
          <div className="mb-4 flex items-center justify-center gap-1">
            {[...Array(5)].map((_, index) => (
              <Star key={index} className="h-5 w-5 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <p className="text-muted-foreground">4.9/5 average rating from 2,000+ reviews</p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div key={testimonial.author} className="relative rounded-2xl border border-border/50 bg-card p-8 transition-all hover:border-border">
              <p className="mb-6 text-foreground leading-relaxed">&quot;{testimonial.quote}&quot;</p>
              <div className="flex items-center gap-3">
                <img
                  src={testimonial.avatar || "/placeholder.svg"}
                  alt={testimonial.author}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-medium text-foreground">{testimonial.author}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
              <div className="absolute right-6 top-6 flex gap-0.5">
                {[...Array(5)].map((_, index) => (
                  <Star key={index} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
