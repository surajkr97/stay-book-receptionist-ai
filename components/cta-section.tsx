import { Button } from "@/components/ui/button";
import { Mic, MessageCircle, Plug, ArrowRight } from "lucide-react";
import { GridBackground } from "@/components/ui/grid-background";

export function CTASection() {
  return (
    <section
      id="cta-section"
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      <GridBackground variant="dots" />

      <div className="container relative mx-auto px-4">
        <div className="relative mx-auto max-w-4xl overflow-hidden rounded-2xl border bg-linear-to-br from-primary/10 via-accent/5 to-background p-12 text-center">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px]" />

          <div className="relative">
            <h2 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl mb-6">
              Let <span className="text-primary">StayBookVoice</span> Answer Every Booking Call
            </h2>
            <p className="text-lg text-muted-foreground mb-12 text-pretty leading-relaxed">
              Join hotels that are transforming guest experiences with voice AI
            </p>

            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              {/* <Button size="lg" className="w-full sm:w-auto">
                <Mic className="mr-2 h-5 w-5" />
                Talk to AI
              </Button> */}
              <Button
                size="lg"
                // variant="outline"
                className="w-full sm:w-auto bg-green-700 hover:bg-green-900 text-white cursor-pointer"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Connect on WhatsApp
              </Button>
              <Button
                size="lg"
                className="w-full sm:w-auto cursor-pointer"
              >
                <Plug className="mr-2 h-5 w-5" />
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
