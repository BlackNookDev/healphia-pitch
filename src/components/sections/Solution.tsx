"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { useInView } from "react-intersection-observer";
import { SOLUTION_COMPARISON, SOLUTION_INTRO } from "@/lib/data";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionShell } from "@/components/ui/SectionShell";
import { cn } from "@/lib/utils";

const glowHeading =
  "font-display font-semibold text-[color:var(--teal-light)] [text-shadow:0_0_20px_rgba(96,165,250,0.5),0_0_40px_rgba(59,130,246,0.2)]";

function CompareCell({
  text,
  variant,
}: {
  text: string;
  variant: "pain" | "benefit";
}) {
  const Icon = variant === "pain" ? X : Check;
  return (
    <div className="flex items-start gap-3 text-[color:var(--text-primary)]">
      <Icon
        size={18}
        strokeWidth={2}
        aria-hidden
        className="mt-0.5 shrink-0 opacity-90"
      />
      <span className="text-sm leading-relaxed sm:text-base">{text}</span>
    </div>
  );
}

function ComparisonRow({
  pain,
  benefit,
  index,
}: {
  pain: string;
  benefit: string;
  index: number;
}) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.35 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 14 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
      transition={{ duration: 0.45, ease: "easeOut", delay: index * 0.07 }}
      className="group grid gap-4 border-b border-[color:var(--border)]/50 py-4 last:border-b-0 md:grid-cols-2 md:gap-x-12 md:py-5 lg:gap-x-20"
    >
      <CompareCell text={pain} variant="pain" />
      <CompareCell text={benefit} variant="benefit" />
    </motion.div>
  );
}

export function Solution() {
  return (
    <SectionShell
      id="cozum"
      badge="ÇÖZÜM"
      title="Çözüm"
      subtitle={SOLUTION_INTRO}
    >
      <ScrollReveal>
        <div className="mx-auto w-full max-w-4xl text-left">
          <div className="mb-4 grid grid-cols-2 gap-4 md:mb-6 md:gap-x-12 lg:gap-x-20">
            <h3 className={cn(glowHeading, "text-sm sm:text-base")}>Mevcut Durum</h3>
            <h3 className={cn(glowHeading, "text-sm sm:text-base")}>Healphia ile</h3>
          </div>

          <div
            role="table"
            aria-label="Mevcut süreçler ile Healphia karşılaştırması"
          >
            {SOLUTION_COMPARISON.map((row, index) => (
              <ComparisonRow
                key={row.pain}
                pain={row.pain}
                benefit={row.benefit}
                index={index}
              />
            ))}
          </div>
        </div>
      </ScrollReveal>
    </SectionShell>
  );
}
