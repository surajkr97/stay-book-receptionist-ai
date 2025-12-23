import { Badge } from "@/components/ui/badge"
import { Languages } from "lucide-react"

export function LanguageSupport() {
  return (
    <section className="py-24 lg:py-32 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center">
          <Badge variant="outline" className="mb-4">
            <Languages className="mr-1 h-3 w-3" />
            Bilingual Support
          </Badge>
          <h2 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl mb-6">
            Speak Naturally, In Your Language
          </h2>
          <p className="text-lg text-muted-foreground mb-12 text-pretty">
            StayBookVoice understands both Hindi and English, making every guest
            feel at home
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border bg-linear-to-br from-primary/10 to-primary/5 p-8">
              <div className="mb-4 text-6xl">&#x1F1EE;&#x1F1F3;</div>
              <h3 className="mb-2 text-2xl font-bold">Hindi</h3>
              <p className="text-muted-foreground">
                "कमरे की बुकिंग करनी है" — Understood perfectly
              </p>
            </div>
            <div className="rounded-2xl border bg-linear-to-br from-accent/30 to-accent/10 p-8">
              <div className="mb-4 text-6xl">&#x1F1EC;&#x1F1E7;</div>
              <h3 className="mb-2 text-2xl font-bold">English</h3>
              <p className="text-muted-foreground">
                "I need to book a room" — Crystal clear
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
