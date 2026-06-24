import type { ReactNode } from "react";
import { GlowCard } from "@/components/ui/GlowCard";
import { cn } from "@/lib/utils";

type Props = {
  value: ReactNode;
  label: string;
  className?: string;
};

export function StatCard({ value, label, className }: Props) {
  return (
    <GlowCard color="mint" className={cn("p-0", className)}>
      <div className="flex flex-col gap-1">
        <div className="text-4xl md:text-5xl font-display tracking-tight text-[color:var(--mint)]">
          {value}
        </div>
        <div className="text-sm text-[color:var(--text-muted)]">{label}</div>
      </div>
    </GlowCard>
  );
}

