"use client";

import Link from "next/link";
import { ArrowRight, LineChart } from "lucide-react";
import { BUSINESS_MODEL_CANVAS } from "@/lib/data";
import { GlowCard } from "@/components/ui/GlowCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionShell } from "@/components/ui/SectionShell";

export function BusinessModel() {
  return (
    <SectionShell
      id="is-modeli"
      badge="İŞ MODELİ KANVASI"
      title="İş Modeli Kanvası"
    >
      <ScrollReveal>
        <Link
          href="/finansal-projeksiyon"
          className="group mb-10 block rounded-2xl no-underline outline-none ring-offset-2 ring-offset-[color:var(--bg-primary)] focus-visible:ring-2 focus-visible:ring-[color:var(--mint)]"
        >
          <GlowCard color="mint" className="h-full transition-transform duration-200 group-hover:scale-[1.01]">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 rounded-xl border border-[color:var(--border)] bg-black/15 p-2.5 text-[color:var(--mint)]">
                  <LineChart size={22} aria-hidden />
                </span>
                <div>
                  <div className="font-display text-lg font-semibold text-[color:var(--text-primary)]">
                    Finansal projeksiyon
                  </div>
                  <p className="mt-1 max-w-xl text-sm text-[color:var(--text-muted)]">
                    36 aylık senaryo, gelir–maliyet–net K/Z, faz özeti ve interaktif grafikler; personel maliyeti hariç
                    model.
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2 self-end font-display text-sm font-semibold text-[color:var(--mint)] sm:self-center">
                Raporu aç
                <ArrowRight className="transition-transform group-hover:translate-x-0.5" size={18} aria-hidden />
              </div>
            </div>
          </GlowCard>
        </Link>
      </ScrollReveal>

      <div className="grid auto-rows-fr grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {BUSINESS_MODEL_CANVAS.map((block, idx) => (
          <ScrollReveal key={block.title} delay={idx * 0.04} className="h-full min-h-0">
            <GlowCard
              className="flex h-full min-h-[12.5rem] flex-col"
              color={idx % 3 === 0 ? "mint" : idx % 3 === 1 ? "teal" : "mint"}
            >
              <h3 className="shrink-0 font-display text-sm font-semibold leading-snug text-[color:var(--text-primary)]">
                {block.title}
              </h3>
              <ul className="mt-3 flex-1 space-y-1.5 text-xs leading-relaxed text-[color:var(--text-muted)] sm:text-[13px]">
                {block.bullets.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[color:var(--mint)]/70" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </GlowCard>
          </ScrollReveal>
        ))}
      </div>
    </SectionShell>
  );
}
