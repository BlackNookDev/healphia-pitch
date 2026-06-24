"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  COST_PARAMS,
  fmtCurrency,
  PROJECTION,
  REVENUE_PARAMS,
  type KpiCard,
} from "@/lib/financialProjection";
import { FinancialCharts } from "@/components/financial/FinancialCharts";
import { GlowCard } from "@/components/ui/GlowCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { cn } from "@/lib/utils";

const reportDate = new Date().toLocaleDateString("tr-TR", {
  day: "2-digit",
  month: "long",
  year: "numeric",
});

const kpiToneClass: Record<KpiCard["tone"], string> = {
  default: "text-[color:var(--text-primary)]",
  positive: "text-emerald-400",
  negative: "text-red-400",
  accent: "text-[color:var(--teal-light)]",
};

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-xs font-display uppercase tracking-[0.14em] text-[color:var(--text-dim)]">
      {children}
    </h2>
  );
}

function ParamTable({
  title,
  rows,
}: {
  title: string;
  rows: readonly { label: string; value: string; highlight?: boolean }[];
}) {
  return (
    <GlowCard color="teal" className="h-full">
      <p className="mb-3 text-xs font-display font-semibold uppercase tracking-widest text-[color:var(--text-dim)]">
        {title}
      </p>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-[color:var(--border)]/60 text-left text-[10px] uppercase tracking-wider text-[color:var(--text-dim)]">
            <th className="pb-2 font-semibold">Parametre</th>
            <th className="pb-2 text-right font-semibold">Değer</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.label}
              className="border-b border-[color:var(--border)]/30 last:border-0"
            >
              <td
                className={cn(
                  "py-2.5 pr-3 text-[color:var(--text-muted)]",
                  row.highlight && "font-semibold text-[color:var(--text-primary)]",
                )}
              >
                {row.label}
              </td>
              <td
                className={cn(
                  "py-2.5 text-right font-medium text-[color:var(--text-primary)]",
                  row.highlight && "font-bold",
                )}
              >
                {row.value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </GlowCard>
  );
}

function KpiGrid({ items, delay = 0 }: { items: KpiCard[]; delay?: number }) {
  return (
    <motion.div
      className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.08, delayChildren: delay } },
      }}
    >
      {items.map((kpi) => (
        <motion.div
          key={kpi.label}
          variants={{
            hidden: { opacity: 0, y: 16 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
          }}
        >
          <GlowCard color="mint" className="h-full">
            <p className="text-[11px] leading-snug text-[color:var(--text-dim)]">{kpi.label}</p>
            <p className={cn("mt-2 font-display text-xl font-bold md:text-2xl", kpiToneClass[kpi.tone])}>
              {kpi.value}
            </p>
            {kpi.sub ? (
              <p className="mt-1 text-[10px] text-[color:var(--text-dim)]">{kpi.sub}</p>
            ) : null}
          </GlowCard>
        </motion.div>
      ))}
    </motion.div>
  );
}

const phaseRowClass: Record<1 | 2 | 3, string> = {
  1: "",
  2: "bg-emerald-500/[0.06]",
  3: "bg-violet-500/[0.06]",
};

export function FinancialProjectionView() {
  const data = PROJECTION;

  return (
    <div className="min-h-screen pb-20 pt-8">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <Link
          href="/#is-modeli"
          className="inline-flex text-sm text-[color:var(--teal-light)] underline-offset-4 hover:underline"
        >
          ← İş modeli bölümüne dön
        </Link>

        <ScrollReveal className="mt-8 border-b border-[color:var(--border)] pb-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-display uppercase tracking-[0.2em] text-[color:var(--text-dim)]">
                Healphia
              </p>
              <h1 className="mt-2 font-display text-3xl font-bold text-[color:var(--text-primary)] md:text-4xl">
                Finansal projeksiyon
              </h1>
              <p className="mt-2 text-sm text-[color:var(--text-muted)]">
                Yatırım projeksiyonu & kar/zarar analizi · 36 aylık senaryo · personel maliyeti hariç
              </p>
            </div>
            <div className="text-right text-xs leading-relaxed text-[color:var(--text-dim)]">
              <p>
                Tarih: <span className="text-[color:var(--text-muted)]">{reportDate}</span>
              </p>
              <p>Hedef: 1.000 aktif terapist · Komisyon %5</p>
              <p>
                API $0,85/seans · Kur <span className="text-[color:var(--text-primary)]">45,37 ₺</span>
              </p>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.05} className="mt-8">
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200/90">
            Personel maliyeti kaldırılmıştır. Dolar kuru{" "}
            <strong className="font-semibold text-emerald-100">45,37 ₺</strong> — API seans maliyeti ₺28&apos;den{" "}
            <strong className="font-semibold text-emerald-100">₺38,56</strong>&apos;ya yükseldi. Aylık sabit taban{" "}
            <strong className="font-semibold text-emerald-100">₺45.000</strong> (altyapı + pazarlama + diğer).
          </div>
        </ScrollReveal>

        <section className="mt-12 space-y-4">
          <SectionTitle>Model parametreleri</SectionTitle>
          <div className="grid gap-4 lg:grid-cols-2">
            <ScrollReveal delay={0.04}>
              <ParamTable title="Gelir parametresi" rows={REVENUE_PARAMS} />
            </ScrollReveal>
            <ScrollReveal delay={0.08}>
              <ParamTable title="Maliyet parametresi" rows={COST_PARAMS} />
            </ScrollReveal>
          </div>
        </section>

        <section className="mt-14 space-y-4">
          <SectionTitle>36. ay sonu — temel göstergeler</SectionTitle>
          <KpiGrid items={data.kpisRow1} />
          <KpiGrid items={data.kpisRow2} delay={0.12} />
        </section>

        <section className="mt-14">
          <SectionTitle>Terapist büyümesi & aylık net kar/zarar</SectionTitle>
          <div className="mt-4">
            <FinancialCharts
              chartLabels={data.chartLabels}
              therapists={data.therapists}
              revenue={data.revenue}
              totalCost={data.totalCost}
              net={data.net}
              cumulative={data.cumulative}
            />
          </div>
        </section>

        <section className="mt-14 space-y-4">
          <SectionTitle>Faz bazlı özet</SectionTitle>
          <ScrollReveal>
            <GlowCard color="teal" className="overflow-x-auto p-0">
              <table className="w-full min-w-[640px] text-sm">
                <thead>
                  <tr className="bg-[color:var(--bg-elevated)]/80 text-left text-[10px] uppercase tracking-wider text-[color:var(--text-dim)]">
                    <th className="px-4 py-3 font-semibold">Faz</th>
                    <th className="px-4 py-3 font-semibold">Dönem</th>
                    <th className="px-4 py-3 font-semibold">Terapist</th>
                    <th className="px-4 py-3 text-right font-semibold">Toplam gelir</th>
                    <th className="px-4 py-3 text-right font-semibold">Toplam maliyet</th>
                    <th className="px-4 py-3 text-right font-semibold">Net K/Z</th>
                  </tr>
                </thead>
                <tbody>
                  {data.phases.map((phase, i) => (
                    <motion.tr
                      key={phase.id}
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08, duration: 0.45 }}
                      className="border-t border-[color:var(--border)]/40"
                    >
                      <td className="px-4 py-3 font-medium text-[color:var(--text-primary)]">
                        {phase.name}
                      </td>
                      <td className="px-4 py-3 text-[color:var(--text-muted)]">{phase.period}</td>
                      <td className="px-4 py-3 text-[color:var(--text-muted)]">{phase.therapistRange}</td>
                      <td className="px-4 py-3 text-right font-medium text-emerald-400">
                        {fmtCurrency(phase.totalRevenue)}
                      </td>
                      <td className="px-4 py-3 text-right font-medium text-red-400">
                        {fmtCurrency(phase.totalCost)}
                      </td>
                      <td
                        className={cn(
                          "px-4 py-3 text-right font-bold",
                          phase.net >= 0 ? "text-emerald-400" : "text-red-400",
                        )}
                      >
                        {fmtCurrency(phase.net)}
                      </td>
                    </motion.tr>
                  ))}
                  <tr className="border-t border-[color:var(--border)] bg-[color:var(--bg-elevated)]/50 font-bold">
                    <td colSpan={3} className="px-4 py-3 text-[color:var(--text-primary)]">
                      3 yıl toplam
                    </td>
                    <td className="px-4 py-3 text-right text-emerald-400">
                      {fmtCurrency(data.totals.revenue)}
                    </td>
                    <td className="px-4 py-3 text-right text-red-400">
                      {fmtCurrency(data.totals.cost)}
                    </td>
                    <td
                      className={cn(
                        "px-4 py-3 text-right",
                        data.totals.net >= 0 ? "text-emerald-400" : "text-red-400",
                      )}
                    >
                      {fmtCurrency(data.totals.net)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </GlowCard>
          </ScrollReveal>
        </section>

        <section className="mt-14 space-y-4">
          <SectionTitle>Ay ay detay tablosu</SectionTitle>
          <ScrollReveal>
            <GlowCard color="teal" className="max-h-[480px] overflow-auto p-0">
              <table className="w-full min-w-[720px] text-xs md:text-sm">
                <thead className="sticky top-0 z-10 bg-[color:var(--bg-elevated)]/95 backdrop-blur">
                  <tr className="text-right text-[10px] uppercase tracking-wider text-[color:var(--text-dim)]">
                    <th className="px-3 py-3 text-left font-semibold">Ay</th>
                    <th className="px-3 py-3 font-semibold">Terapist</th>
                    <th className="px-3 py-3 font-semibold">Gelir</th>
                    <th className="px-3 py-3 font-semibold">API</th>
                    <th className="px-3 py-3 font-semibold">Toplam maliyet</th>
                    <th className="px-3 py-3 font-semibold">Net K/Z</th>
                    <th className="px-3 py-3 font-semibold">Kümülatif</th>
                  </tr>
                </thead>
                <tbody>
                  {data.months.map((row, i) => (
                    <motion.tr
                      key={row.month}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true, amount: 0.05 }}
                      transition={{ delay: Math.min(i * 0.02, 0.4), duration: 0.35 }}
                      className={cn(
                        "border-t border-[color:var(--border)]/25 text-right",
                        phaseRowClass[row.phase],
                      )}
                    >
                      <td className="px-3 py-2 text-left font-medium text-[color:var(--text-primary)]">
                        Ay {row.month}
                      </td>
                      <td className="px-3 py-2 text-[color:var(--text-muted)]">
                        {row.therapists.toLocaleString("tr-TR")}
                      </td>
                      <td className="px-3 py-2 font-medium text-emerald-400/90">
                        {fmtCurrency(row.revenue)}
                      </td>
                      <td className="px-3 py-2 text-[color:var(--text-muted)]">
                        {fmtCurrency(row.apiCost)}
                      </td>
                      <td className="px-3 py-2 text-red-400/90">{fmtCurrency(row.totalCost)}</td>
                      <td
                        className={cn(
                          "px-3 py-2 font-semibold",
                          row.net >= 0 ? "text-emerald-400" : "text-red-400",
                        )}
                      >
                        {fmtCurrency(row.net)}
                      </td>
                      <td
                        className={cn(
                          "px-3 py-2 font-semibold",
                          row.cumulative >= 0 ? "text-emerald-400" : "text-red-400",
                        )}
                      >
                        {fmtCurrency(row.cumulative)}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </GlowCard>
          </ScrollReveal>
        </section>

        <footer className="mt-12 flex flex-col gap-2 border-t border-[color:var(--border)]/50 pt-6 text-[10px] text-[color:var(--text-dim)] sm:flex-row sm:justify-between">
          <span>
            Bu rapor model tahminlerine dayanmaktadır. Kur: 45,37 ₺/$ · Personel maliyeti dahil edilmemiştir.
          </span>
          <span>Healphia — Gizli</span>
        </footer>
      </div>
    </div>
  );
}
