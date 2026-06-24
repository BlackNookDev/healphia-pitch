import { cn } from "@/lib/utils";
import type { PropsWithChildren } from "react";

type Color = "teal" | "mint" | "red" | "amber";

type Props = PropsWithChildren<{
  className?: string;
  color?: Color;
  accentColor?: string;
}>;

const COLOR_TO_GLOW: Record<Color, string> = {
  teal: "rgba(2,128,144,0.18)",
  mint: "rgba(2,195,154,0.18)",
  red: "rgba(239,68,68,0.12)",
  amber: "rgba(245,158,11,0.14)",
};

export function GlowCard({
  children,
  className,
  color = "teal",
  accentColor,
}: Props) {
  const glow = COLOR_TO_GLOW[color];
  return (
    <div
      className={cn(
        "relative rounded-2xl border bg-[color:var(--bg-surface)]/70 backdrop-blur",
        "border-[color:var(--border)] transition-transform duration-200 hover:scale-[1.02]",
        "overflow-hidden",
        className,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-24 opacity-70 blur-2xl"
        style={{
          background: `radial-gradient(60% 60% at 20% 20%, ${glow} 0%, rgba(0,0,0,0) 60%)`,
        }}
      />

      <div
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 h-full w-[2px] opacity-80"
        style={{
          background: accentColor ?? "rgba(2,195,154,0.0)",
        }}
      />

      <div className="relative p-6">{children}</div>
    </div>
  );
}

