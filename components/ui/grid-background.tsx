export function GridBackground({ variant = "default" }: { variant?: "default" | "dots" | "subtle" }) {
  if (variant === "dots") {
    return (
      <div className="absolute inset-0 bg-[radial-gradient(circle,hsl(var(--primary)/0.1)_1px,transparent_1px)] bg-size-[24px_24px]" />
    );
  }

  if (variant === "subtle") {
    return (
      <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border)/0.3)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.3)_1px,transparent_1px)] bg-size-[48px_48px]" />
    );
  }

  return (
    <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border)/0.5)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.5)_1px,transparent_1px)] bg-size-[32px_32px]" />
  );
}
