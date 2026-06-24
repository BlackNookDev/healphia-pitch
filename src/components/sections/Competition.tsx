"use client";

import {
  Brain,
  Check,
  GraduationCap,
  Shield,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";
import { COMPETITION, COMPETITIVE_ADVANTAGE } from "@/lib/data";
import { GlowCard } from "@/components/ui/GlowCard";
import { ComparisonTable } from "@/components/ui/ComparisonTable";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionShell } from "@/components/ui/SectionShell";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<string, LucideIcon> = {
  Brain,
  Sparkles,
  Users,
  GraduationCap,
  Shield,
  Check,
};

const glowHeading =
  "font-display font-semibold text-[color:var(--teal-light)] [text-shadow:0_0_20px_rgba(96,165,250,0.5),0_0_40px_rgba(59,130,246,0.2)]";

function AdvantageIcon({
  name,
  variant,
}: {
  name: string;
  variant: "filled" | "outline" | "success";
}) {
  const Icon = ICON_MAP[name] ?? Brain;

  if (variant === "filled") {
    return (
      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[color:var(--teal-light)] text-[#070b16] shadow-[0_0_20px_rgba(96,165,250,0.35)]">
        <Icon size={22} strokeWidth={2.25} aria-hidden />
      </span>
    );
  }

  if (variant === "success") {
    return (
      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-[#070b16] shadow-[0_0_20px_rgba(16,185,129,0.35)]">
        <Icon size={22} strokeWidth={2.5} aria-hidden />
      </span>
    );
  }

  return (
    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center text-[color:var(--text-primary)]">
      <Icon size={36} strokeWidth={1.5} aria-hidden />
    </span>
  );
}

export function Competition() {
  return (
    <SectionShell
      id="rekabet"
      badge="REKABET ANALİZİ"
      title="Rekabet Analizi"
    >
      <GlowCard className="p-0">
        <div className="p-2 md:p-4">
          <ComparisonTable headers={COMPETITION.headers} rows={COMPETITION.rows} />
        </div>
      </GlowCard>

      <ScrollReveal className="mt-10 md:mt-12">
        <div className="mx-auto w-full max-w-3xl">
          <h3 className={cn(glowHeading, "text-left text-sm sm:text-base")}>Rekabet Avantajı</h3>

          <ul className="mt-4 flex flex-col gap-3 sm:gap-4">
            {COMPETITIVE_ADVANTAGE.map((item, idx) => (
              <li key={item.text}>
                <ScrollReveal delay={idx * 0.05}>
                  <GlowCard color="teal" className="h-full">
                    <div className="flex items-start gap-4 sm:gap-5">
                      <AdvantageIcon name={item.icon} variant={item.variant} />
                      <p className="pt-1.5 text-sm leading-relaxed text-[color:var(--text-primary)] sm:text-base">
                        {item.text}
                      </p>
                    </div>
                  </GlowCard>
                </ScrollReveal>
              </li>
            ))}
          </ul>
        </div>
      </ScrollReveal>
    </SectionShell>
  );
}
