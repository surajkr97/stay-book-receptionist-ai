"use client"

export function LightRaysBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Base gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />

      {/* Light rays */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 h-[500px] w-[1px] bg-gradient-to-b from-primary/40 via-primary/20 to-transparent rotate-12 origin-top" />
        <div className="absolute top-0 left-1/3 h-[600px] w-[2px] bg-gradient-to-b from-primary/30 via-primary/15 to-transparent rotate-6 origin-top" />
        <div className="absolute top-0 left-1/2 h-[700px] w-[2px] bg-gradient-to-b from-primary/50 via-primary/25 to-transparent origin-top" />
        <div className="absolute top-0 right-1/3 h-[600px] w-[2px] bg-gradient-to-b from-primary/30 via-primary/15 to-transparent -rotate-6 origin-top" />
        <div className="absolute top-0 right-1/4 h-[500px] w-[1px] bg-gradient-to-b from-primary/40 via-primary/20 to-transparent -rotate-12 origin-top" />
      </div>

      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_center,transparent_0%,hsl(var(--background))_70%)]" />

      {/* Subtle noise texture */}
      <div
        className="absolute inset-0 opacity-30 mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  )
}
