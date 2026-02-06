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
        "Our edge is not just AI models -- it is owning the booking moment. We optimise for conversion, not conversations.",
    },
    {
      title: "Built by the StayBook Team",
      description:
        "StayBookVoice is built by the team behind StayBook, evolving from a booking engine into a complete operating system for hotels.",
    },
  ];

  const stats = [
    { value: "500+", label: "Hotels Powered" },
    { value: "1M+", label: "Calls Handled" },
    { value: "99.9%", label: "Uptime" },
    { value: "24/7", label: "Always On" },
  ];

  return (
    <section className="relative">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
        {/* Hero area */}
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
            Our Story
          </span>

          <h1 className="mt-6 font-serif text-4xl font-bold tracking-tight text-foreground text-balance sm:text-5xl lg:text-6xl">
            Powering hotel bookings with{" "}
            <span className="italic text-primary">Voice AI</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">
            StayBookVoice is an AI-powered voice assistant built for hotels in
            India. We help properties capture every booking opportunity by
            answering calls, recovering missed leads, and automating guest
            conversations -- 24/7.
          </p>
        </div>

        {/* Stats row */}
        <div className="mx-auto mt-20 grid max-w-4xl grid-cols-2 gap-6 md:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="rounded-2xl border border-border bg-card p-6 text-center shadow-sm"
            >
              <div className="font-serif text-3xl font-bold text-primary">
                {stat.value}
              </div>
              <div className="mt-2 text-sm text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Cards */}
        <div className="mx-auto mt-20 grid max-w-5xl gap-6 md:grid-cols-2">
          {cards.map((card, index) => (
            <div
              key={index}
              className="group rounded-2xl border border-border bg-card p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 font-serif text-lg font-bold text-primary">
                {String(index + 1).padStart(2, "0")}
              </div>
              <h3 className="mb-3 font-serif text-xl font-bold text-foreground">
                {card.title}
              </h3>
              <p className="text-base leading-relaxed text-muted-foreground">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
