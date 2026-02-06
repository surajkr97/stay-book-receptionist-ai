import { TrendingDown, Zap, Clock, Star } from "lucide-react";

const benefits = [
  {
    icon: TrendingDown,
    title: "Recover Lost Revenue",
    description: "Missed calls convert into bookings automatically. No lead left behind.",
  },
  {
    icon: Zap,
    title: "Higher Conversion per Call",
    description: "Instant, accurate responses to every pricing and availability question.",
  },
  {
    icon: Clock,
    title: "24/7 Availability",
    description: "Never miss a guest inquiry, whether it is 2 PM or 2 AM.",
  },
  {
    icon: Star,
    title: "Better Guest Experience",
    description: "Your staff focuses on in-house guests while AI handles incoming calls.",
  },
];

export function Benefits() {
  return (
    <section className="relative border-t border-border/40 bg-secondary/20 py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-primary">
            Benefits
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Why hotels choose StayBookVoice
          </h2>
        </div>

        {/* Benefits grid */}
        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group flex gap-5 rounded-xl border border-border/60 bg-card p-6 transition-colors hover:border-primary/30"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <benefit.icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="mb-1.5 text-base font-semibold text-foreground">
                  {benefit.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
