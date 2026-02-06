"use client";

import { Play } from "lucide-react";

export function DemoSection() {
  return (
    <section id="demo" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
            <Play className="mr-1.5 inline h-3 w-3" />
            Live Demo
          </span>
          <h2 className="mt-6 font-serif text-3xl font-bold tracking-tight text-foreground text-balance sm:text-4xl lg:text-5xl">
            Watch it close a booking in real-time
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            A real hotel booking call handled entirely by our AI assistant.
          </p>
        </div>

        {/* Video container */}
        <div className="mx-auto mt-16 max-w-5xl">
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-lg">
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

          {/* Conversation sample cards */}
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-7">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-xs font-bold text-foreground">
                  G
                </div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Guest
                </p>
              </div>
              <p className="font-serif text-lg italic leading-relaxed text-foreground">
                {"\"Check available rooms near the beach area\""}
              </p>
            </div>
            <div className="rounded-2xl border border-primary/20 bg-primary/5 p-7">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  AI
                </div>
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                  StayBook Voice
                </p>
              </div>
              <p className="font-serif text-lg italic leading-relaxed text-foreground">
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
