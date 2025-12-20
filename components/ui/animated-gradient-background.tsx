import { cn } from "@/lib/utils"

interface AnimatedGradientBackgroundProps {
  className?: string
}

export function AnimatedGradientBackground({ className }: AnimatedGradientBackgroundProps) {
  return (
    <div className={cn("absolute inset-0 -z-10 overflow-hidden", className)}>
      {/* Animated gradient orbs */}
      <div className="absolute left-[10%] top-[20%] h-[500px] w-[500px] rounded-full bg-primary/20 blur-[120px] animate-pulse" />
      <div className="absolute right-[10%] top-[60%] h-[400px] w-[400px] rounded-full bg-blue-500/20 blur-[100px] animate-pulse delay-1000" />
      <div className="absolute left-[50%] bottom-[10%] h-[350px] w-[350px] rounded-full bg-purple-500/10 blur-[100px] animate-pulse delay-500" />

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:64px_64px]" />
    </div>
  )
}
