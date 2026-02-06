import { Button } from "@/components/ui/button";
import { CheckCircle, ArrowRight } from "lucide-react";
import Link from "next/link";

const integrationFeatures = [
  "Real-time room availability sync",
  "Automated booking flow end-to-end",
  "Location and amenity guidance",
  "Guest query resolution",
  "Payment link generation",
];

export function StaybookIntegration() {
  return (
    <section id="integration" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Left: text */}
          <div>
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-primary">
              Integration
            </p>
            <h2 className="mb-6 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              Seamless Staybook PMS integration
            </h2>
            <p className="mb-8 text-muted-foreground leading-relaxed text-pretty">
              Your AI receptionist connects directly to Staybook for real-time
              bookings, availability checks, and automated payment follow-ups.
            </p>

            <div className="mb-8 flex flex-col gap-3">
              {integrationFeatures.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="h-4 w-4 shrink-0 text-primary" />
                  <span className="text-sm text-foreground">{feature}</span>
                </div>
              ))}
            </div>

            <Link
              href="https://dashboard.staybook.in/login"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="cursor-pointer rounded-full px-6 text-sm font-medium">
                Integrate with Staybook
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          {/* Right: visual card */}
          <div className="rounded-xl border border-border/60 bg-card p-8">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Connection Status
                </p>
                <p className="mt-1 text-sm font-semibold text-foreground">
                  Staybook PMS
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                Connected
              </span>
            </div>

            <div className="mb-6 h-px bg-border" />

            {/* Mock data */}
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-lg bg-secondary/50 p-4">
                <div className="text-2xl font-bold tracking-tight text-foreground">
                  127
                </div>
                <div className="mt-1 text-xs text-muted-foreground">
                  Rooms Available
                </div>
              </div>
              <div className="rounded-lg bg-secondary/50 p-4">
                <div className="text-2xl font-bold tracking-tight text-foreground">
                  98%
                </div>
                <div className="mt-1 text-xs text-muted-foreground">
                  Sync Success
                </div>
              </div>
              <div className="rounded-lg bg-secondary/50 p-4">
                <div className="text-2xl font-bold tracking-tight text-foreground">
                  342
                </div>
                <div className="mt-1 text-xs text-muted-foreground">
                  Calls This Month
                </div>
              </div>
              <div className="rounded-lg bg-secondary/50 p-4">
                <div className="text-2xl font-bold tracking-tight text-foreground">
                  89
                </div>
                <div className="mt-1 text-xs text-muted-foreground">
                  Bookings Closed
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
