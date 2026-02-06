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
    highlight: true,
  },
  {
    icon: HelpCircle,
    title: "Price Inquiry Follow-ups",
    description:
      'No more "rate pooch ke gayab" guests. Automated follow-ups that convert inquiries into confirmed stays.',
    highlight: false,
  },
  {
    icon: Bell,
    title: "Date & Availability Clarification",
    description:
      "Handles common date confusion automatically with natural language understanding.",
    highlight: false,
  },
  {
    icon: Mic,
    title: "Booking & Cancellation Queries",
    description:
      "Handle reservations, modifications, and cancellations effortlessly without human intervention.",
    highlight: true,
  },
  {
    icon: Users,
    title: "Smart Human Handover",
    description:
      "Seamless transfer to your staff when human assistance is genuinely needed.",
    highlight: false,
  },
];

export function KeyFeatures() {
  return (
    <section id="features" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
            Capabilities
          </span>
          <h2 className="mt-6 font-serif text-3xl font-bold tracking-tight text-foreground text-balance sm:text-4xl lg:text-5xl">
            Everything your hotel needs to close more bookings
          </h2>
          <p className="mt-5 text-lg text-muted-foreground text-pretty">
            From the first ring to the final confirmation, our AI handles every step.
          </p>
        </div>

        {/* Feature cards -- bento layout */}
        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-2xl border p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                feature.highlight
                  ? "border-primary/20 bg-primary/5"
                  : "border-border bg-card"
              } ${index === 0 ? "md:col-span-2 lg:col-span-2" : ""}`}
            >
              <div
                className={`mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl ${
                  feature.highlight
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-foreground"
                }`}
              >
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="mb-3 font-serif text-xl font-bold text-foreground">
                {feature.title}
              </h3>
              <p className="text-base leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
