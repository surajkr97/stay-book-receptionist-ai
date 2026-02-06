import { Languages } from "lucide-react";

export function LanguageSupport() {
  return (
    <section className="relative border-t border-border/40 bg-secondary/20 py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-4xl">
          {/* Header */}
          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-primary">
              <Languages className="mr-1 inline h-3 w-3" />
              Bilingual Support
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              Your guests speak naturally. So does our AI.
            </h2>
            <p className="mt-4 text-muted-foreground">
              StayBookVoice understands both Hindi and English, making every
              guest feel at home.
            </p>
          </div>

          {/* Language cards */}
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-border/60 bg-card p-8">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-2xl">
                {"🇮🇳"}
              </div>
              <h3 className="mb-2 text-xl font-semibold text-foreground">
                Hindi
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {'"कमरे की बुकिंग करनी है" -- Understood perfectly'}
              </p>
              <div className="mt-6 rounded-md bg-secondary/50 px-4 py-3">
                <p className="text-xs font-mono text-muted-foreground">
                  {'Intent: room_booking | Confidence: 98%'}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-border/60 bg-card p-8">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-2xl">
                {"🇬🇧"}
              </div>
              <h3 className="mb-2 text-xl font-semibold text-foreground">
                English
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {'"I need to book a room" -- Crystal clear'}
              </p>
              <div className="mt-6 rounded-md bg-secondary/50 px-4 py-3">
                <p className="text-xs font-mono text-muted-foreground">
                  {'Intent: room_booking | Confidence: 99%'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
