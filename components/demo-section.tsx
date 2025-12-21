"use client"

import { Button } from "@/components/ui/button"
import { Mic, Play } from "lucide-react"
import { useState, useRef } from "react"
import { Badge } from "@/components/ui/badge"
import { AnimatedGradientBackground } from "@/components/ui/animated-gradient-background"

export function DemoSection() {
  const [isListening, setIsListening] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  const handleMicClick = () => {
    setIsListening(!isListening)

    // Play or pause audio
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

  const handleAudioEnded = () => {
    setIsPlaying(false)
    setIsListening(false)
  }

  return (
    <section id="demo" className="relative py-24 lg:py-32 overflow-hidden">
      <AnimatedGradientBackground />
      <audio
        ref={audioRef}
        src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Staybook%20AI-0UDCPDKUGVZP1j1YQAuqE5z5l2kdGA.mp3"
        onEnded={handleAudioEnded}
        preload="auto"
      />

      <div className="container relative mx-auto px-4">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">
              <Play className="mr-1 h-3 w-3" />
              Live Demo
            </Badge>
            <h2 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl mb-4">
              Hear It Close a Booking — Live
            </h2>
            <p className="text-lg text-muted-foreground text-pretty">
              Listen to a real hotel booking call handled by AI.
            </p>
          </div>

          <div className="rounded-2xl border bg-card/80 backdrop-blur-sm p-8 shadow-lg">
            <div className="flex flex-col items-center gap-8">
              <Button
                size="lg"
                onClick={handleMicClick}
                className="h-32 w-32 rounded-full text-xl shadow-xl hover:shadow-2xl hover:shadow-primary/20 transition-all"
              >
                <Mic className="h-12 w-12" />
              </Button>

              <div className="flex h-16 items-center justify-center gap-1">
                {isListening &&
                  [...Array(20)].map((_, i) => (
                    <div
                      key={i}
                      className="w-1 rounded-full bg-primary animate-pulse"
                      style={{
                        height: `${Math.random() * 50 + 30}%`,
                        animationDelay: `${i * 0.05}s`,
                        animationDuration: "0.8s",
                      }}
                    />
                  ))}
              </div>

              <div className="w-full space-y-4">
                <div className="rounded-lg border bg-muted/50 p-4">
                  <p className="mb-1 text-sm font-semibold">Guest:</p>
                  <p className="text-muted-foreground">
                    "Check available rooms near the beach area"
                  </p>
                </div>
                <div className="rounded-lg border border-primary/30 bg-primary/5 p-4">
                  <p className="mb-1 text-sm font-semibold">YourVoice.ai:</p>
                  <p className="text-muted-foreground">
                    "I found 3 deluxe rooms available near the beach. Would you
                    like to see pricing and amenities?"
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
