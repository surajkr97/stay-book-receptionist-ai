"use client"

import { Button } from "@/components/ui/button"
import { Mic, ArrowRight } from "lucide-react"
import { LightRaysBackground } from "@/components/ui/light-rays-background"
import { useState, useRef, useEffect } from "react"
import Link from "next/link"

export function HeroSection() {
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  const handleTalkToAI = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
        audioRef.current.currentTime = 0
        setIsPlaying(false)
      } else {
        audioRef.current.play()
        setIsPlaying(true)
      }
    }
  }

  const handleAudioEnded = (): void => {
    setIsPlaying(false)
  }

  return (
    <section className="relative overflow-hidden">
      <LightRaysBackground />
      <audio
        ref={audioRef}
        src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Staybook%20AI-0UDCPDKUGVZP1j1YQAuqE5z5l2kdGA.mp3"
        onEnded={handleAudioEnded}
        preload="auto"
      />

      <div className="container relative mx-auto px-4 py-16 lg:py-24">
        <div className="mx-auto max-w-5xl text-center">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border bg-muted px-4 py-1.5 text-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            Built for Hotels • Powered by Voice AI
          </div>

          <h1 className="mb-6 text-5xl font-bold tracking-tight text-balance sm:text-6xl lg:text-7xl">
            Booking Revenue OS,{" "}
            <span className="bg-linear-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              for Modern Hotels in India
            </span>
          </h1>

          <p className="mb-10 text-xl text-muted-foreground text-pretty leading-relaxed sm:text-2xl">
            We answer booking calls, recover missed calls, clarify dates, follow
            up on price inquiries, and close payments — automatically, 24x7.
          </p>

          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button
              size="lg"
              className="w-full sm:w-auto text-base px-8 cursor-pointer"
              onClick={handleTalkToAI}
            >
              <Mic className="mr-2 h-5 w-5" />
              {isPlaying ? "Playing..." : "Talk to AI"}
            </Button>
            <Link
              href="https://staybook.in"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                size="lg"
                variant="outline"
                className="w-full bg-transparent px-8 text-base sm:w-auto cursor-pointer"
              >
                Sign in to Staybook
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="mt-20">
            <VoiceWaveform isPlaying={isPlaying} />
          </div>
        </div>
      </div>
    </section>
  );
}

function VoiceWaveform({ isPlaying }: { isPlaying: boolean }) {
  const [heights, setHeights] = useState<number[]>([]);

  useEffect(() => {
    setHeights([...Array(40)].map((_, i) => Math.sin(i * 0.5) * 30 + 40));
  }, []);

  return (
    <div className="relative mx-auto w-full max-w-2xl">
      <div className="flex items-center justify-center gap-1.5 h-40">
        {[...Array(40)].map((_, i) => (
          <div
            key={i}
            className={`w-1 rounded-full ${
              isPlaying ? "bg-primary" : "bg-primary/80"
            }`}
            style={{
              height: `${heights[i] ?? 40}%`,
              animation: `pulse ${
                isPlaying ? "1s" : "2s"
              } ease-in-out infinite`,
              animationDelay: `${i * 0.05}s`,
            }}
          />
        ))}
      </div>

      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className={`flex h-24 w-24 items-center justify-center rounded-full border-2 ${
            isPlaying ? "border-primary" : "border-primary/50"
          } bg-background/80 shadow-2xl shadow-primary/20 backdrop-blur-sm transition-all`}
        >
          <Mic
            className={`h-10 w-10 ${
              isPlaying ? "text-primary animate-pulse" : "text-primary"
            }`}
          />
        </div>
      </div>
    </div>
  );
}
