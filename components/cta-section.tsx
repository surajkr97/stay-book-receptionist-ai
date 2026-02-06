import { Button } from "@/components/ui/button";
import { MessageCircle, ArrowRight } from "lucide-react";
import Link from "next/link";

export function CTASection() {
  return (
    <section id="cta-section" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-card">
          {/* Subtle background pattern */}
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,hsl(0_0%_50%/0.03)_1px,transparent_1px),linear-gradient(to_bottom,hsl(0_0%_50%/0.03)_1px,transparent_1px)] bg-[size:24px_24px]" />
          {/* Glow */}
          <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/8 blur-[80px]" />

          <div className="relative px-8 py-16 text-center sm:px-16 lg:py-20">
            <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl">
              Let <span className="text-primary">StayBookVoice</span> answer
              every booking call
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-muted-foreground leading-relaxed text-pretty">
              Join hotels across India that are transforming guest experiences
              and recovering lost revenue with voice AI.
            </p>

            <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Link
                href="https://wa.me/+919220343123?text=Hi%20StaybookVoice%2C%0AI%E2%80%99m%20interested%20in%20booking%20a%20room.%0APlease%20share%20availability%20and%20the%20best%20price."
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="lg"
                  className="w-full cursor-pointer rounded-full bg-[#25D366] px-8 text-sm font-medium text-[#111b21] hover:bg-[#20bd5a] sm:w-auto"
                >
                  <MessageCircle className="mr-2 h-4 w-4" />
                  Connect on WhatsApp
                </Button>
              </Link>
              <Button
                asChild
                size="lg"
                className="w-full cursor-pointer rounded-full px-8 text-sm font-medium sm:w-auto"
              >
                <Link href="/contact">
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
