"use client";

import { motion } from "framer-motion";
import { Clock, Users, type LucideIcon } from "lucide-react";
import { useInView } from "react-intersection-observer";
import { PROBLEM_HIGHLIGHTS, PROBLEM_INTRO } from "@/lib/data";
import { GlowCard } from "@/components/ui/GlowCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionBadge } from "@/components/ui/SectionBadge";

const ICON_MAP: Record<string, LucideIcon> = {
  Clock,
  Users,
};

function ProblemHighlightCard({
  icon,
  variant,
  text,
  index,
}: {
  icon: string;
  variant: "circle" | "plain";
  text: string;
  index: number;
}) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.35 });
  const Icon = ICON_MAP[icon] ?? Clock;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.1 }}
      className="h-full"
    >
      <GlowCard color={index === 0 ? "teal" : "mint"} className="h-full">
        <div className="flex items-start gap-5 sm:gap-6">
          {variant === "circle" ? (
            <span
              className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[color:var(--teal-light)] text-[#070b16] shadow-[0_0_20px_rgba(96,165,250,0.35)] sm:h-14 sm:w-14"
              aria-hidden
            >
              <Icon size={26} strokeWidth={2.25} />
            </span>
          ) : (
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center text-[color:var(--text-primary)] sm:h-14 sm:w-14">
              <Icon size={40} strokeWidth={1.5} aria-hidden />
            </span>
          )}
          <p className="pt-1 text-base leading-relaxed text-[color:var(--text-primary)] sm:pt-2 sm:text-lg">
            {text}
          </p>
        </div>
      </GlowCard>
    </motion.div>
  );
}

export function Problem() {
  return (
    <section id="problem">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-4 py-20 md:px-6">
        <div className="mb-10 flex w-full max-w-3xl flex-col items-center gap-4 text-center">
          <SectionBadge text="PROBLEM" />
          <h2 className="sr-only">Problem</h2>
          <p className="text-[color:var(--text-muted)] leading-relaxed">{PROBLEM_INTRO}</p>
        </div>

        <ScrollReveal className="w-full max-w-4xl">
          <div className="grid gap-4 sm:grid-cols-2">
            {PROBLEM_HIGHLIGHTS.map((item, index) => (
              <ProblemHighlightCard
                key={item.id}
                icon={item.icon}
                variant={item.variant}
                text={item.text}
                index={index}
              />
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
