"use client";

import { Button } from "@/components/ui/button";
import { Mic, ArrowRight, Phone, TrendingUp, Clock, Pause } from "lucide-react";
import { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";

export function HeroSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const handleTalkToAI = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
        setIsPlaying(false);
      } else {
        audioRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  const handleAudioEnded = (): void => {
    setIsPlaying(false);
  };

  return (
    <section className="relative overflow-hidden pb-24 pt-12 lg:pb-32 lg:pt-20">
      <audio
        ref={audioRef}
        src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Staybook%20AI-0UDCPDKUGVZP1j1YQAuqE5z5l2kdGA.mp3"
        onEnded={handleAudioEnded}
        preload="auto"
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Top badge */}
        <div className="mb-10 flex justify-center">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-primary/20 bg-primary/5 px-5 py-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            <span className="text-sm font-medium text-primary">
              AI-Powered Hotel Assistant
            </span>
          </div>
        </div>

        {/* Main heading -- large serif */}
        <div className="mx-auto max-w-5xl text-center">
          <h1 className="font-serif text-5xl font-bold leading-[1.1] tracking-tight text-foreground text-balance sm:text-6xl lg:text-7xl xl:text-8xl">
            Never miss a{" "}
            <span className="italic text-primary">booking call</span>{" "}
            again
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty lg:text-xl">
            Your AI receptionist answers calls, recovers missed inquiries,
            clarifies dates, follows up on pricing, and closes bookings --
            automatically, 24/7, in Hindi and English.
          </p>

          {/* CTA Row */}
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button
              size="lg"
              className="h-14 rounded-lg bg-foreground px-8 text-base font-medium text-background hover:bg-foreground/90"
              onClick={handleTalkToAI}
            >
              {isPlaying ? (
                <Pause className="mr-2 h-5 w-5" />
              ) : (
                <Mic className="mr-2 h-5 w-5" />
              )}
              {isPlaying ? "Stop Playback" : "Hear the AI in Action"}
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-14 rounded-lg border-border bg-card px-8 text-base font-medium text-foreground hover:bg-secondary"
            >
              <Link href="/contact">
                Request a Demo
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>

        {/* Hero image with stats overlay */}
        <div className="relative mt-20">
          <div className="overflow-hidden rounded-2xl border border-border shadow-lg">
            <Image
              src="/hero-hotel.jpg"
              alt="Modern hotel lobby with warm lighting"
              width={1400}
              height={700}
              priority
              className="h-[300px] w-full object-cover sm:h-[400px] lg:h-[500px]"
            />
          </div>

          {/* Floating audio indicator */}
          {isPlaying && (
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
              <div className="flex items-center gap-3 rounded-full border border-border bg-card/95 px-6 py-3 shadow-xl backdrop-blur-lg">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className="w-1 rounded-full bg-primary"
                      style={{
                        height: `${12 + Math.random() * 16}px`,
                        animation: "pulse 0.8s ease-in-out infinite",
                        animationDelay: `${i * 0.1}s`,
                      }}
                    />
                  ))}
                </div>
                <span className="text-sm font-medium text-foreground">
                  AI Receptionist Speaking...
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Stats row below image */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
          <StatCard
            icon={Phone}
            value="24/7"
            label="Always on, never misses a call"
          />
          <StatCard
            icon={TrendingUp}
            value="3x"
            label="More bookings from recovered leads"
          />
          <StatCard
            icon={Clock}
            value={"< 2s"}
            label="Average response time to guests"
          />
        </div>
      </div>
    </section>
  );
}

function StatCard({
  icon: Icon,
  value,
  label,
}: {
  icon: React.ComponentType<{ className?: string }>;
  value: string;
  label: string;
}) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
        <Icon className="h-5 w-5 text-primary" />
      </div>
      <div>
        <div className="font-serif text-3xl font-bold tracking-tight text-foreground">
          {value}
        </div>
        <div className="text-sm text-muted-foreground">{label}</div>
      </div>
    </div>
  );
}
