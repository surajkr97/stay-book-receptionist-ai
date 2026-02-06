import { Languages } from "lucide-react";

export function LanguageSupport() {
  return (
    <section className="bg-secondary py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Left: content */}
          <div>
            <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
              <Languages className="mr-1.5 inline h-3 w-3" />
              Bilingual Support
            </span>
            <h2 className="mt-6 font-serif text-3xl font-bold tracking-tight text-foreground text-balance sm:text-4xl lg:text-5xl">
              Your guests speak naturally. So does our AI.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground text-pretty">
              StayBookVoice understands both Hindi and English fluently, making
              every guest feel welcomed and understood from the very first word.
            </p>
          </div>

          {/* Right: language cards */}
          <div className="flex flex-col gap-6">
            {/* Hindi card */}
            <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
              <div className="mb-4 flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-2xl">
                  {"🇮🇳"}
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-foreground">
                    Hindi
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Full conversational support
                  </p>
                </div>
              </div>
              <div className="rounded-xl bg-secondary p-5">
                <p className="mb-3 font-serif text-base italic text-foreground">
                  {'"kamre ki booking karni hai"'}
                </p>
                <div className="flex items-center gap-2">
                  <div className="h-1.5 flex-1 rounded-full bg-primary/20">
                    <div
                      className="h-1.5 rounded-full bg-primary"
                      style={{ width: "98%" }}
                    />
                  </div>
                  <span className="text-xs font-bold text-primary">98%</span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  Intent: room_booking | Confidence
                </p>
              </div>
            </div>

            {/* English card */}
            <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
              <div className="mb-4 flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-2xl">
                  {"🇬🇧"}
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-foreground">
                    English
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Crystal clear understanding
                  </p>
                </div>
              </div>
              <div className="rounded-xl bg-secondary p-5">
                <p className="mb-3 font-serif text-base italic text-foreground">
                  {'"I need to book a room for two nights"'}
                </p>
                <div className="flex items-center gap-2">
                  <div className="h-1.5 flex-1 rounded-full bg-primary/20">
                    <div
                      className="h-1.5 rounded-full bg-primary"
                      style={{ width: "99%" }}
                    />
                  </div>
                  <span className="text-xs font-bold text-primary">99%</span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  Intent: room_booking | Confidence
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
