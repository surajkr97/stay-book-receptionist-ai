"use client";

import { Play } from "lucide-react";

export function DemoSection() {
  return (
    <section id="demo" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-primary">
            <Play className="mr-1 inline h-3 w-3" />
            Live Demo
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Hear it close a booking -- live
          </h2>
          <p className="mt-4 text-muted-foreground">
            Watch a real hotel booking call handled entirely by AI.
          </p>
        </div>

        {/* Video */}
        <div className="mx-auto max-w-4xl">
          <div className="overflow-hidden rounded-xl border border-border/60">
            <div className="relative aspect-video w-full">
              <iframe
                src="https://www.youtube.com/embed/GGswMLRIRgs"
                title="StayBook Voice AI Demo"
                className="absolute inset-0 h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>

          {/* Conversation sample */}
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-border/60 bg-card p-5">
              <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Guest
              </p>
              <p className="text-sm leading-relaxed text-foreground">
                {"\"Check available rooms near the beach area\""}
              </p>
            </div>
            <div className="rounded-lg border border-primary/20 bg-primary/5 p-5">
              <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                StayBook Voice
              </p>
              <p className="text-sm leading-relaxed text-foreground">
                {
                  "\"I found 3 deluxe rooms available near the beach. Would you like to see pricing and amenities?\""
                }
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
