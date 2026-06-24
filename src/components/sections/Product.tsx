"use client";

import { FEATURES } from "@/lib/data";
import { ProductDashboardDemo } from "@/components/sections/ProductDashboardDemo";
import { SystemArchitectureDiagram } from "@/components/sections/SystemArchitectureDiagram";
import { GlowCard } from "@/components/ui/GlowCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionShell } from "@/components/ui/SectionShell";

export function Product() {
  return (
    <SectionShell
      id="urun"
      badge="ÜRÜN & TEKNOLOJİ"
      title="Ürün ve Teknoloji"
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((title, idx) => (
          <ScrollReveal key={title} delay={idx * 0.04}>
            <GlowCard className="h-full" color="teal">
              <div className="font-display font-semibold text-[color:var(--text-primary)]">
                {title}
              </div>
            </GlowCard>
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal delay={0.08} className="mt-16 md:mt-20">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-stretch gap-4">
          <p className="text-center font-display text-lg font-semibold text-[color:var(--text-primary)] md:text-xl">
            Terapist paneli
          </p>
          <ProductDashboardDemo />
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.12}>
        <div className="mx-auto mt-16 flex w-full max-w-6xl flex-col items-stretch gap-6 md:mt-24">
          <div className="text-center">
            <p className="font-display text-lg font-semibold text-[color:var(--text-primary)] md:text-xl">
              Sistem diyagramı
            </p>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-[color:var(--border)] bg-[color:var(--bg-surface)]/75 shadow-[0_0_0_1px_rgba(2,128,144,0.08),0_24px_80px_-24px_rgba(2,128,144,0.18)] ring-1 ring-[color:var(--border)]/40 backdrop-blur">
            <SystemArchitectureDiagram />
          </div>
        </div>
      </ScrollReveal>
    </SectionShell>
  );
}
