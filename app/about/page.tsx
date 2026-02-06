export default function AboutPage() {
  const cards = [
    {
      title: "Why StayBookVoice?",
      description:
        "Hotels lose bookings every day due to missed calls, unclear communication, and delayed follow-ups. StayBookVoice ensures no guest inquiry goes unanswered.",
    },
    {
      title: "Built for Indian Hotels",
      description:
        "StayBookVoice understands real hotel conversations -- Hindi, English, mixed-language queries, pricing doubts, and date confusion.",
    },
    {
      title: "More Than Just AI",
      description:
        "Our edge isn't just AI models -- it's owning the booking moment. We optimise for conversion, not conversations.",
    },
    {
      title: "Built by the StayBook Team",
      description:
        "StayBookVoice is built by the team behind StayBook, evolving from a booking engine into a complete operating system for hotels.",
    },
  ];

  return (
    <section className="relative">
      {/* Subtle grid */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,hsl(0_0%_50%/0.03)_1px,transparent_1px),linear-gradient(to_bottom,hsl(0_0%_50%/0.03)_1px,transparent_1px)] bg-[size:64px_64px]" />

      <div className="relative mx-auto max-w-4xl px-6 py-24 lg:py-32">
        <div className="text-center">
          {/* Badge */}
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-primary">
            About
          </p>

          <h1 className="mb-6 text-3xl font-bold tracking-tight text-foreground text-balance sm:text-4xl lg:text-5xl">
            Powering hotel bookings with{" "}
            <span className="text-primary">Voice AI</span>
          </h1>

          <p className="mx-auto mb-16 max-w-2xl text-muted-foreground leading-relaxed text-pretty">
            StayBookVoice is an AI-powered voice assistant built for hotels in
            India. We help properties capture every booking opportunity by
            answering calls, recovering missed leads, and automating guest
            conversations -- 24/7.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-6 md:grid-cols-2">
          {cards.map((card, index) => (
            <div
              key={index}
              className="group rounded-xl border border-border/60 bg-card p-6 transition-colors hover:border-primary/30"
            >
              <h3 className="mb-3 text-lg font-semibold text-foreground">
                {card.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
