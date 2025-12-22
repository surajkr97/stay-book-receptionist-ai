import { Mic, Brain, Plug, CheckCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { AnimatedGradientBackground } from "@/components/ui/animated-gradient-background"

const steps = [
  {
    icon: Mic,
    title: "Guest calls in Hindi or English",
    description: "Natural booking conversations in the guest's language",
  },
  {
    icon: Brain,
    title: "AI understands booking intent & dates",
    description:
      "Handles “aaj / kal / parson”, room types, pricing & availability",
  },
  {
    icon: Plug,
    title: "Connected to Staybook PMS",
    description: "Live availability, pricing & booking rules sync in real-time",
  },
  {
    icon: CheckCircle,
    title: "Booking closed or payment followed up",
    description: "Automated confirmations or smart handover to staff",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 lg:py-32 bg-muted/50 overflow-hidden">
      <AnimatedGradientBackground />

      <div className="container relative mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <Badge variant="outline" className="mb-4">
            Process
          </Badge>
          <h2 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl mb-4">How It Works</h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Simple, seamless, and smart — your guests get instant assistance
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={index} className="relative flex flex-col items-center text-center">
              <div className="relative mb-6">
                <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-primary/30 bg-background/50 backdrop-blur-sm">
                  <step.icon className="h-8 w-8 text-primary" />
                </div>
                {/* <div className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground shadow-lg">
                  {index + 1}
                </div> */}
              </div>
              <h3 className="mb-2 text-lg font-semibold text-balance">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed text-pretty">{step.description}</p>
              {index < steps.length - 1 && (
                <div className="absolute left-[60%] top-10 hidden h-0.5 w-[80%] bg-linear-to-r from-primary/30 to-transparent lg:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
