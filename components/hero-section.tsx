"use client";

import { Button } from "@/components/ui/button";
import { Mic, ArrowRight, Phone, TrendingUp, Clock } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";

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
    <section className="relative overflow-hidden">
      {/* Subtle grid background */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,hsl(0_0%_50%/0.03)_1px,transparent_1px),linear-gradient(to_bottom,hsl(0_0%_50%/0.03)_1px,transparent_1px)] bg-[size:64px_64px]" />
      {/* Radial glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[120px]" />

      <audio
        ref={audioRef}
        src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Staybook%20AI-0UDCPDKUGVZP1j1YQAuqE5z5l2kdGA.mp3"
        onEnded={handleAudioEnded}
        preload="auto"
      />

      <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-20 lg:pb-32 lg:pt-28">
        <div className="mx-auto max-w-4xl text-center">
          {/* Status badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border/60 bg-secondary/50 px-4 py-1.5 text-sm text-muted-foreground backdrop-blur-sm">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
            </span>
            AI-Powered Hotel Booking Assistant
          </div>

          {/* Heading */}
          <h1 className="mb-6 text-4xl font-bold leading-[1.1] tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Never miss a booking call.{" "}
            <span className="text-primary">Ever again.</span>
          </h1>

          {/* Subheading */}
          <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">
            We answer booking calls, recover missed inquiries, clarify dates,
            follow up on pricing, and close payments -- automatically, 24/7, in
            Hindi and English.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Button
              size="lg"
              className="w-full cursor-pointer rounded-full px-8 text-sm font-medium sm:w-auto"
              onClick={handleTalkToAI}
            >
              <Mic className="mr-2 h-4 w-4" />
              {isPlaying ? "Playing..." : "Hear the AI in Action"}
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="w-full cursor-pointer rounded-full bg-transparent px-8 text-sm font-medium sm:w-auto"
            >
              <Link href="/contact">
                Request a Demo
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        {/* Stats row */}
        <div className="mt-20 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border/60 bg-border/60 sm:grid-cols-3">
          <StatCard
            icon={Phone}
            value="24/7"
            label="Call answering, every single day"
          />
          <StatCard
            icon={TrendingUp}
            value="3x"
            label="More bookings from recovered calls"
          />
          <StatCard
            icon={Clock}
            value={"<2s"}
            label="Average response time to guests"
          />
        </div>

        {/* Waveform */}
        {isPlaying && (
          <div className="mt-12 flex items-center justify-center">
            <VoiceWaveform />
          </div>
        )}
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
    <div className="flex items-center gap-4 bg-card p-6">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
        <Icon className="h-5 w-5 text-primary" />
      </div>
      <div>
        <div className="text-2xl font-bold tracking-tight text-foreground">
          {value}
        </div>
        <div className="text-sm text-muted-foreground">{label}</div>
      </div>
    </div>
  );
}

function VoiceWaveform() {
  const [heights, setHeights] = useState<number[]>([]);

  useEffect(() => {
    setHeights([...Array(24)].map((_, i) => Math.sin(i * 0.6) * 30 + 40));
  }, []);

  return (
    <div className="flex items-center gap-1 rounded-full border border-primary/20 bg-primary/5 px-6 py-3">
      <Mic className="mr-2 h-4 w-4 animate-pulse text-primary" />
      {[...Array(24)].map((_, i) => (
        <div
          key={i}
          className="w-0.5 rounded-full bg-primary/70"
          style={{
            height: `${(heights[i] ?? 40) * 0.4}px`,
            animation: "pulse 1s ease-in-out infinite",
            animationDelay: `${i * 0.05}s`,
          }}
        />
      ))}
      <span className="ml-3 text-xs font-medium text-primary">
        AI is speaking...
      </span>
    </div>
  );
}
