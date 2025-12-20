import { Mic, HelpCircle, Bell, Phone, FileText, Users, Plug } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { ParticlesBackground } from "@/components/ui/particles-background"

const features = [
  {
    icon: Mic,
    title: "Real-time Voice Conversations",
    description: "Natural, human-like interactions with instant responses",
  },
  {
    icon: HelpCircle,
    title: "Hotel FAQs",
    description: "Check-in, checkout, amenities, and general inquiries",
  },
  {
    icon: Bell,
    title: "Room Service via Voice",
    description: "Order food, request housekeeping, and more",
  },
  {
    icon: Phone,
    title: "Call Handling / IVR Replacement",
    description: "Smart call routing and automated phone support",
  },
  {
    icon: FileText,
    title: "Booking & Cancellation Queries",
    description: "Handle reservations and modifications effortlessly",
  },
  {
    icon: Users,
    title: "Smart Handover to Human Staff",
    description: "Seamless transfer when human assistance is needed",
  },
  {
    icon: Plug,
    title: "Seamless Staybook PMS Integration",
    description: "Direct connection to your property management system",
  },
]

export function KeyFeatures() {
  return (
    <section id="features" className="relative py-24 lg:py-32 overflow-hidden">
      <ParticlesBackground quantity={60} />

      <div className="container relative mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <Badge variant="outline" className="mb-4">
            Features
          </Badge>
          <h2 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl mb-4">
            Everything Your Hotel Needs
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Exceptional guest service powered by advanced voice AI technology
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-lg border bg-card p-6 transition-all hover:shadow-lg hover:border-primary/50"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
