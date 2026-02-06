import { TrendingDown, Zap, Clock, Star } from "lucide-react";

const benefits = [
  {
    icon: TrendingDown,
    title: "Recover Lost Revenue",
    description:
      "Missed calls convert into bookings automatically. No lead left behind, no revenue lost.",
    stat: "40%",
    statLabel: "revenue recovered",
  },
  {
    icon: Zap,
    title: "Higher Conversion per Call",
    description:
      "Instant, accurate responses to every pricing and availability question close more deals.",
    stat: "3x",
    statLabel: "conversion boost",
  },
  {
    icon: Clock,
    title: "24/7 Availability",
    description:
      "Never miss a guest inquiry, whether it is 2 PM or 2 AM. Your AI never sleeps.",
    stat: "100%",
    statLabel: "uptime guaranteed",
  },
  {
    icon: Star,
    title: "Better Guest Experience",
    description:
      "Your staff focuses on in-house guests while AI handles all incoming calls with care.",
    stat: "4.9",
    statLabel: "satisfaction score",
  },
];

export function Benefits() {
  return (
    <section className="bg-secondary py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
            Results
          </span>
          <h2 className="mt-6 font-serif text-3xl font-bold tracking-tight text-foreground text-balance sm:text-4xl lg:text-5xl">
            Why hotels choose StayBookVoice
          </h2>
        </div>

        {/* Benefits cards */}
        <div className="grid gap-6 md:grid-cols-2">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div>
                <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                  <benefit.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-3 font-serif text-xl font-bold text-foreground">
                  {benefit.title}
                </h3>
                <p className="text-base leading-relaxed text-muted-foreground">
                  {benefit.description}
                </p>
              </div>
              <div className="mt-8 flex items-baseline gap-2 border-t border-border pt-6">
                <span className="font-serif text-4xl font-bold text-primary">
                  {benefit.stat}
                </span>
                <span className="text-sm text-muted-foreground">
                  {benefit.statLabel}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
