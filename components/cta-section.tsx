import { Button } from "@/components/ui/button";
import { MessageCircle, ArrowRight } from "lucide-react";
import Link from "next/link";

export function CTASection() {
  return (
    <section id="cta-section" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-foreground px-8 py-20 text-center sm:px-16 lg:py-28">
          {/* Decorative circles */}
          <div className="pointer-events-none absolute -left-20 -top-20 h-80 w-80 rounded-full border border-background/10" />
          <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full border border-background/10" />
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5" />

          <div className="relative">
            <h2 className="mx-auto max-w-3xl font-serif text-3xl font-bold tracking-tight text-background text-balance sm:text-4xl lg:text-6xl">
              Let StayBookVoice answer every booking call
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg text-background/70 text-pretty">
              Join hotels across India that are transforming guest experiences
              and recovering lost revenue with voice AI.
            </p>

            <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link
                href="https://wa.me/+919220343123?text=Hi%20StaybookVoice%2C%0AI%E2%80%99m%20interested%20in%20booking%20a%20room.%0APlease%20share%20availability%20and%20the%20best%20price."
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="lg"
                  className="h-14 rounded-lg bg-[#25D366] px-8 text-base font-medium text-[#111b21] hover:bg-[#20bd5a]"
                >
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Connect on WhatsApp
                </Button>
              </Link>
              <Button
                asChild
                size="lg"
                className="h-14 rounded-lg bg-background px-8 text-base font-medium text-foreground hover:bg-background/90"
              >
                <Link href="/contact">
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
