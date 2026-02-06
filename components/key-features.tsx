import {
  Mic,
  HelpCircle,
  Bell,
  Phone,
  Users,
} from "lucide-react";

const features = [
  {
    icon: Phone,
    title: "Call Answering & Missed Call Recovery",
    description:
      "Every inquiry is captured -- even at 3 AM. No booking slips through the cracks.",
  },
  {
    icon: HelpCircle,
    title: "Price Inquiry Follow-ups",
    description:
      'No more "rate pooch ke gayab" guests. Automated follow-ups that convert.',
  },
  {
    icon: Bell,
    title: "Date & Availability Clarification",
    description:
      "Handles common date confusion automatically with natural language.",
  },
  {
    icon: Mic,
    title: "Booking & Cancellation Queries",
    description:
      "Handle reservations, modifications, and cancellations effortlessly.",
  },
  {
    icon: Users,
    title: "Smart Human Handover",
    description:
      "Seamless transfer to your staff when human assistance is needed.",
  },
];

export function KeyFeatures() {
  return (
    <section id="features" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="mb-16">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-primary">
            Features
          </p>
          <h2 className="max-w-lg text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Everything your hotel needs to close more bookings
          </h2>
        </div>

        {/* Feature grid */}
        <div className="grid gap-px overflow-hidden rounded-xl border border-border/60 bg-border/60 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group flex flex-col bg-card p-8 transition-colors hover:bg-secondary/30"
            >
              <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <feature.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="mb-2 text-base font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}

          {/* Extra cell to complete the grid */}
          <div className="hidden bg-card p-8 lg:flex lg:items-center lg:justify-center">
            <p className="text-center text-sm text-muted-foreground">
              And much more coming soon...
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
