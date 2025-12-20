import { TrendingDown, Zap, Clock, Star } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { GridBackground } from "@/components/ui/grid-background"

const benefits = [
  {
    icon: TrendingDown,
    title: "Reduce Front Desk Workload",
    description: "Automate routine queries and free up staff for complex tasks",
  },
  {
    icon: Zap,
    title: "Faster Guest Support",
    description: "Instant responses to common questions and requests",
  },
  {
    icon: Clock,
    title: "24/7 Availability",
    description: "Never miss a guest inquiry, day or night",
  },
  {
    icon: Star,
    title: "Better Guest Experience",
    description: "Personalized, immediate assistance in their language",
  },
]

export function Benefits() {
  return (
    <section className="relative py-24 lg:py-32 bg-muted/50 overflow-hidden">
      <GridBackground variant="subtle" />

      <div className="container relative mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <Badge variant="outline" className="mb-4">
            Benefits
          </Badge>
          <h2 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl mb-4">Benefits for Your Hotel</h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Transform your guest service while optimizing operations
          </p>
        </div>

        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group rounded-lg border bg-card p-6 transition-all hover:shadow-lg hover:border-primary/50"
            >
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <benefit.icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <div>
                  <h3 className="mb-2 text-lg font-semibold">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{benefit.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
