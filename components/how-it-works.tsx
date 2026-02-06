import { Mic, Brain, Plug, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: Mic,
    step: "01",
    title: "Guest calls in Hindi or English",
    description: "Natural booking conversations in the guest's preferred language.",
  },
  {
    icon: Brain,
    step: "02",
    title: "AI understands booking intent",
    description:
      'Handles "aaj / kal / parson", room types, pricing & availability intelligently.',
  },
  {
    icon: Plug,
    step: "03",
    title: "Connected to Staybook PMS",
    description:
      "Live availability, pricing & booking rules sync in real-time.",
  },
  {
    icon: CheckCircle,
    step: "04",
    title: "Booking closed or followed up",
    description:
      "Automated confirmations, payment links, or smart handover to staff.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative border-t border-border/40 bg-secondary/20 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-primary">
            Process
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            How it works
          </h2>
          <p className="mt-4 text-muted-foreground">
            From call to confirmed booking in four simple steps.
          </p>
        </div>

        {/* Steps */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="absolute right-0 top-8 hidden h-px w-8 translate-x-full bg-border lg:block" />
              )}

              <div className="flex flex-col">
                <span className="mb-4 text-xs font-semibold uppercase tracking-widest text-primary">
                  Step {step.step}
                </span>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-border/60 bg-card">
                  <step.icon className="h-5 w-5 text-foreground" />
                </div>
                <h3 className="mb-2 text-base font-semibold text-foreground text-balance">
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
    </section>
  );
}
