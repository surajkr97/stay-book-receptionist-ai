"use client"

export function LightRaysBackground() {
  return (
    <div className="block md:hidden absolute inset-0 overflow-hidden">
      {/* Base gradient background */}
      <div className="absolute inset-0 bg-linear-to-b from-background via-primary/5 to-background" />

      {/* Light rays */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 h-125 w-px bg-linear-to-b from-primary/40 via-primary/20 to-transparent rotate-12 origin-top" />
        <div className="absolute top-0 left-1/3 h-150 w-0.5 bg-linear-to-b from-primary/30 via-primary/15 to-transparent rotate-6 origin-top" />
        <div className="absolute top-0 left-1/2 h-175 w-0.5 bg-linear-to-b from-primary/50 via-primary/25 to-transparent origin-top" />
        <div className="absolute top-0 right-1/3 h-150 w-0.5 bg-linear-to-b from-primary/30 via-primary/15 to-transparent -rotate-6 origin-top" />
        <div className="absolute top-0 right-1/4 h-125 w-0.5 bg-linear-to-b from-primary/40 via-primary/20 to-transparent -rotate-12 origin-top" />
      </div>

      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_center,transparent_0%,hsl(var(--background))_70%)]" />

      {/* Subtle noise texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          opacity: 0.16,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",

          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 25%, black 25%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 25%, black 25%, transparent 100%)",
        }}
      />
    </div>
  );
}
