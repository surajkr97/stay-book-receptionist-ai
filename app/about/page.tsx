"use client";

export default function AboutPage() {
  return (
    <section className="relative overflow-hidden border-t border-white/5 bg-gradient-to-b from-[#0b0f1a] via-[#0f172a] to-[#0b0f1a]">
      {/* Subtle animated grid */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:28px_28px]" />

      {/* Soft animated glows */}
      <div className="pointer-events-none absolute -left-40 top-20 h-[420px] w-[420px] animate-pulse rounded-full bg-blue-500/20 blur-[160px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-[420px] w-[420px] animate-pulse rounded-full bg-purple-500/20 blur-[160px] delay-1000" />

      <div className="container relative mx-auto px-4 py-24 lg:py-32">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-white/90 backdrop-blur">
            🤖 About StayBookVoice
          </div>

          {/* Heading */}
          <h1 className="mb-6 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Powering Hotel Bookings with{" "}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Voice AI
            </span>
          </h1>

          {/* Intro */}
          <p className="mx-auto mb-16 max-w-3xl text-lg text-white/70 sm:text-xl">
            StayBookVoice is an AI-powered voice assistant built for hotels in
            India. We help properties capture every booking opportunity by
            answering calls, recovering missed leads, and automating guest
            conversations — 24/7.
          </p>

          {/* Cards */}
          <div className="grid gap-8 md:grid-cols-2">
            {/* Card 1 */}
            <div
              className="group relative cursor-pointer rounded-2xl border border-white/10 bg-white/5 p-6 text-left shadow-xl backdrop-blur-xl
                            transition-all duration-300 ease-out
                            hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.07]
                            hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
            >
              <div
                className="pointer-events-none absolute inset-0 rounded-2xl
                              bg-gradient-to-br from-blue-500/10 via-transparent to-transparent
                              opacity-50 transition-opacity duration-300 group-hover:opacity-90"
              />
              <h3 className="mb-3 text-xl font-semibold text-white">
                Why StayBookVoice?
              </h3>
              <p className="text-white/70 transition-colors group-hover:text-white/80">
                Hotels lose bookings every day due to missed calls, unclear
                communication, and delayed follow-ups. StayBookVoice ensures no
                guest inquiry goes unanswered.
              </p>
            </div>

            {/* Card 2 */}
            <div
              className="group relative cursor-pointer rounded-2xl border border-white/10 bg-white/5 p-6 text-left shadow-xl backdrop-blur-xl
                            transition-all duration-300 ease-out
                            hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.07]
                            hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
            >
              <div
                className="pointer-events-none absolute inset-0 rounded-2xl
                              bg-gradient-to-br from-purple-500/10 via-transparent to-transparent
                              opacity-50 transition-opacity duration-300 group-hover:opacity-90"
              />
              <h3 className="mb-3 text-xl font-semibold text-white">
                Built for Indian Hotels
              </h3>
              <p className="text-white/70 transition-colors group-hover:text-white/80">
                StayBookVoice understands real hotel conversations — Hindi,
                English, mixed-language queries, pricing doubts, and date
                confusion.
              </p>
            </div>

            {/* Card 3 */}
            <div
              className="group relative cursor-pointer rounded-2xl border border-white/10 bg-white/5 p-6 text-left shadow-xl backdrop-blur-xl
                            transition-all duration-300 ease-out
                            hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.07]
                            hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
            >
              <div
                className="pointer-events-none absolute inset-0 rounded-2xl
                              bg-gradient-to-br from-cyan-500/10 via-transparent to-transparent
                              opacity-50 transition-opacity duration-300 group-hover:opacity-90"
              />
              <h3 className="mb-3 text-xl font-semibold text-white">
                More Than Just AI
              </h3>
              <p className="text-white/70 transition-colors group-hover:text-white/80">
                Our edge isn’t just AI models — it’s owning the booking moment.
                We optimise for conversion, not conversations.
              </p>
            </div>

            {/* Card 4 */}
            <div
              className="group relative cursor-pointer rounded-2xl border border-white/10 bg-white/5 p-6 text-left shadow-xl backdrop-blur-xl
                            transition-all duration-300 ease-out
                            hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.07]
                            hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
            >
              <div
                className="pointer-events-none absolute inset-0 rounded-2xl
                              bg-gradient-to-br from-blue-500/10 via-transparent to-transparent
                              opacity-50 transition-opacity duration-300 group-hover:opacity-90"
              />
              <h3 className="mb-3 text-xl font-semibold text-white">
                Built by the StayBook Team
              </h3>
              <p className="text-white/70 transition-colors group-hover:text-white/80">
                StayBookVoice is built by the team behind StayBook, evolving
                from a booking engine into a complete operating system for
                hotels.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
