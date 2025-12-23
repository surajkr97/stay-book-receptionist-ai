import { Button } from "@/components/ui/button"
import { CheckCircle, ArrowRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

const integrationFeatures = [
  "Real-time room availability sync",
  "Automated booking flow",
  "Location and amenity guidance",
  "Guest query resolution",
]

export function StaybookIntegration() {
  return (
    <section id="integration" className="py-24 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
          <div>
            <Badge variant="outline" className="mb-4">
              Integration
            </Badge>
            <h2 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl mb-6">
              Seamless Staybook Integration
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed text-pretty">
              Your AI receptionist connects directly to Staybook for real-time
              bookings, availability, and payment follow-ups.
            </p>

            <div className="mb-8 space-y-4">
              {integrationFeatures.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 shrink-0 text-primary" />
                  <span className="text-base">{feature}</span>
                </div>
              ))}
            </div>

            <Link
              href="https://dashboard.staybook.in/login"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button size="lg" className="w-full sm:w-auto cursor-pointer">
                Integrate with Staybook
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="rounded-2xl border bg-card p-8 shadow-lg">
            <div className="space-y-6">
              <div className="flex aspect-video items-center justify-center rounded-lg bg-linear-to-br from-primary/10 to-accent/10">
                <div className="text-center">
                  <div className="mb-4 text-6xl">🔌</div>
                  <p className="text-lg font-semibold">Staybook PMS</p>
                  <Badge variant="outline" className="mt-2">
                    Connected
                  </Badge>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-lg border bg-muted/50 p-4 text-center">
                  <div className="text-2xl font-bold">127</div>
                  <div className="text-sm text-muted-foreground">
                    Rooms Available
                  </div>
                </div>
                <div className="rounded-lg border bg-muted/50 p-4 text-center">
                  <div className="text-2xl font-bold">98%</div>
                  <div className="text-sm text-muted-foreground">
                    Sync Success
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
