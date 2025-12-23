"use client";

import { Play } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { AnimatedGradientBackground } from "@/components/ui/animated-gradient-background";

export function DemoSection() {
  return (
    <section id="demo" className="relative py-24 lg:py-32 overflow-hidden">
      <AnimatedGradientBackground />

      <div className="container relative mx-auto px-4">
        <div className="mx-auto max-w-4xl">
          {/* Heading */}
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">
              <Play className="mr-1 h-3 w-3" />
              Live Demo
            </Badge>

            <h2 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl mb-4">
              Hear It Close a Booking — Live
            </h2>

            <p className="text-lg text-muted-foreground text-pretty">
              Watch a real hotel booking call handled by AI.
            </p>
          </div>

          {/* Video Card */}
          <div className="rounded-2xl border bg-card/80 backdrop-blur-sm p-6 shadow-lg">
            <div className="relative w-full overflow-hidden rounded-xl aspect-video">
              <iframe
                src="https://www.youtube.com/embed/GGswMLRIRgs"
                title="StayBook Voice AI Demo"
                className="absolute inset-0 h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            {/* Conversation UI */}
            <div className="mt-8 space-y-4">
              <div className="rounded-lg border bg-muted/50 p-4">
                <p className="mb-1 text-sm font-semibold">Guest:</p>
                <p className="text-muted-foreground">
                  "Check available rooms near the beach area"
                </p>
              </div>

              <div className="rounded-lg border border-primary/30 bg-primary/5 p-4">
                <p className="mb-1 text-sm font-semibold">StayBook Voice:</p>
                <p className="text-muted-foreground">
                  "I found 3 deluxe rooms available near the beach. Would you
                  like to see pricing and amenities?"
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
