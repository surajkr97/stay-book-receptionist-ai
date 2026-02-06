import { Button } from "@/components/ui/button";
import { CheckCircle, ArrowRight, Wifi, BarChart3, CreditCard, MessageSquare } from "lucide-react";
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
    <section id="integration" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Left: visual dashboard mockup */}
          <div className="order-2 lg:order-1">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-lg sm:p-8">
              {/* Dashboard header */}
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    Integration Status
                  </p>
                  <p className="mt-1 font-serif text-lg font-bold text-foreground">
                    Staybook PMS
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                  </span>
                  Connected
                </span>
              </div>

              <div className="mb-6 h-px bg-border" />

              {/* Live stats grid */}
              <div className="grid grid-cols-2 gap-4">
                <DashboardStat
                  icon={Wifi}
                  value="127"
                  label="Rooms Available"
                />
                <DashboardStat
                  icon={BarChart3}
                  value="98%"
                  label="Sync Success"
                />
                <DashboardStat
                  icon={MessageSquare}
                  value="342"
                  label="Calls This Month"
                />
                <DashboardStat
                  icon={CreditCard}
                  value="89"
                  label="Bookings Closed"
                />
              </div>
            </div>
          </div>

          {/* Right: text */}
          <div className="order-1 lg:order-2">
            <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
              Integration
            </span>
            <h2 className="mt-6 font-serif text-3xl font-bold tracking-tight text-foreground text-balance sm:text-4xl lg:text-5xl">
              Seamless Staybook PMS integration
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground text-pretty">
              Your AI receptionist connects directly to Staybook for real-time
              bookings, availability checks, and automated payment follow-ups.
            </p>

            <div className="mt-8 flex flex-col gap-4">
              {integrationFeatures.map((feature, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <CheckCircle className="h-4 w-4 text-primary" />
                  </div>
                  <span className="text-base text-foreground">{feature}</span>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <Link
                href="https://dashboard.staybook.in/login"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="h-12 rounded-lg bg-foreground px-8 text-sm font-medium text-background hover:bg-foreground/90">
                  Integrate with Staybook
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DashboardStat({
  icon: Icon,
  value,
  label,
}: {
  icon: React.ComponentType<{ className?: string }>;
  value: string;
  label: string;
}) {
  return (
    <div className="rounded-xl bg-secondary p-5">
      <Icon className="mb-3 h-5 w-5 text-primary" />
      <div className="font-serif text-2xl font-bold tracking-tight text-foreground">
        {value}
      </div>
      <div className="mt-1 text-xs text-muted-foreground">{label}</div>
    </div>
  );
}
