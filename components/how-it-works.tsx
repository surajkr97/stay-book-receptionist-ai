import { Mic, Brain, Plug, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: Mic,
    step: "01",
    title: "Guest calls in Hindi or English",
    description:
      "Natural booking conversations in the language your guest is most comfortable with.",
  },
  {
    icon: Brain,
    step: "02",
    title: "AI understands booking intent",
    description:
      'Handles "aaj / kal / parson", room types, pricing & availability with natural intelligence.',
  },
  {
    icon: Plug,
    step: "03",
    title: "Connected to Staybook PMS",
    description:
      "Live availability, pricing & booking rules sync with your property management system in real-time.",
  },
  {
    icon: CheckCircle,
    step: "04",
    title: "Booking closed or followed up",
    description:
      "Automated confirmations, payment links, or smart handover to your front desk staff.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative bg-secondary py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto mb-20 max-w-3xl text-center">
          <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
            How It Works
          </span>
          <h2 className="mt-6 font-serif text-3xl font-bold tracking-tight text-foreground text-balance sm:text-4xl lg:text-5xl">
            From call to confirmed booking
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Four simple steps. Fully automated.
          </p>
        </div>

        {/* Steps -- vertical timeline on mobile, horizontal on desktop */}
        <div className="relative">
          {/* Horizontal connector line (desktop only) */}
          <div className="absolute left-0 right-0 top-[60px] hidden h-px bg-border lg:block" />

          <div className="grid gap-12 lg:grid-cols-4 lg:gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {/* Step number circle */}
                <div className="relative z-10 mb-8 flex h-[120px] w-[120px] flex-col items-center justify-center rounded-full border-2 border-border bg-card shadow-sm lg:mx-auto">
                  <span className="text-xs font-bold uppercase tracking-widest text-primary">
                    Step
                  </span>
                  <span className="font-serif text-3xl font-bold text-foreground">
                    {step.step}
                  </span>
                </div>

                {/* Content */}
                <div className="lg:text-center">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 lg:mx-auto">
                    <step.icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="mb-3 font-serif text-lg font-bold text-foreground text-balance">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
