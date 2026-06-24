"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { fmtCurrency, type FinancialProjection } from "@/lib/financialProjection";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const TICK = { fill: "rgba(230, 235, 255, 0.45)", fontSize: 10 };
const GRID = { stroke: "rgba(96, 165, 250, 0.12)" };

function CurrencyTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { value: number; name: string; color: string }[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-[color:var(--border)] bg-[color:var(--bg-elevated)]/95 px-3 py-2 text-xs shadow-lg backdrop-blur">
      <p className="mb-1 font-medium text-[color:var(--text-primary)]">{label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.color }}>
          {p.name}: {typeof p.value === "number" ? fmtCurrency(p.value, true) : p.value}
        </p>
      ))}
    </div>
  );
}

function TherapistTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { value: number }[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-[color:var(--border)] bg-[color:var(--bg-elevated)]/95 px-3 py-2 text-xs shadow-lg backdrop-blur">
      <p className="font-medium text-[color:var(--text-primary)]">{label}</p>
      <p className="text-[color:var(--teal-light)]">
        Terapist: {payload[0].value.toLocaleString("tr-TR")}
      </p>
    </div>
  );
}

type Props = Pick<
  FinancialProjection,
  "chartLabels" | "therapists" | "revenue" | "totalCost" | "net" | "cumulative"
>;

export function FinancialCharts({
  chartLabels,
  therapists,
  revenue,
  totalCost,
  net,
  cumulative,
}: Props) {
  const series = chartLabels.map((label, i) => ({
    label,
    therapists: therapists[i],
    revenue: revenue[i],
    totalCost: totalCost[i],
    net: net[i],
    cumulative: cumulative[i],
  }));

  return (
    <div className="space-y-10">
      <ScrollReveal>
        <div className="grid gap-6 lg:grid-cols-2">
          <div>
            <h3 className="mb-3 text-xs font-display uppercase tracking-widest text-[color:var(--text-dim)]">
              Terapist büyümesi
            </h3>
            <div className="h-[200px] min-h-[200px] w-full min-w-0">
              <ResponsiveContainer width="100%" height={200} minWidth={0}>
                <LineChart data={series} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={GRID.stroke} vertical={false} />
                  <XAxis dataKey="label" tick={TICK} interval="preserveStartEnd" minTickGap={28} />
                  <YAxis tick={TICK} width={44} />
                  <Tooltip content={<TherapistTooltip />} />
                  <Line
                    type="monotone"
                    dataKey="therapists"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    dot={false}
                    animationDuration={1200}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-display uppercase tracking-widest text-[color:var(--text-dim)]">
              Aylık net kar/zarar
            </h3>
            <div className="h-[200px] min-h-[200px] w-full min-w-0">
              <ResponsiveContainer width="100%" height={200} minWidth={0}>
                <BarChart data={series} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={GRID.stroke} vertical={false} />
                  <XAxis dataKey="label" tick={TICK} interval="preserveStartEnd" minTickGap={28} />
                  <YAxis
                    tick={TICK}
                    width={52}
                    tickFormatter={(v) => fmtCurrency(Number(v), true)}
                  />
                  <Tooltip
                    content={
                      <CurrencyTooltip />
                    }
                  />
                  <Bar dataKey="net" animationDuration={1200} radius={[2, 2, 0, 0]}>
                    {series.map((entry) => (
                      <Cell
                        key={entry.label}
                        fill={entry.net >= 0 ? "#10b981" : "#ef4444"}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.08}>
        <h3 className="mb-3 text-xs font-display uppercase tracking-widest text-[color:var(--text-dim)]">
          Aylık gelir & maliyet
        </h3>
        <div className="h-[200px] min-h-[200px] w-full min-w-0">
          <ResponsiveContainer width="100%" height={200} minWidth={0}>
            <LineChart data={series} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={GRID.stroke} vertical={false} />
              <XAxis dataKey="label" tick={TICK} interval="preserveStartEnd" minTickGap={28} />
              <YAxis tick={TICK} width={52} tickFormatter={(v) => fmtCurrency(Number(v), true)} />
              <Tooltip
                content={
                  <CurrencyTooltip />
                }
              />
              <Line
                type="monotone"
                dataKey="revenue"
                name="Gelir"
                stroke="#10b981"
                strokeWidth={2}
                dot={false}
                animationDuration={1400}
              />
              <Line
                type="monotone"
                dataKey="totalCost"
                name="Maliyet"
                stroke="#ef4444"
                strokeWidth={2}
                strokeDasharray="5 3"
                dot={false}
                animationDuration={1400}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.12}>
        <h3 className="mb-3 text-xs font-display uppercase tracking-widest text-[color:var(--text-dim)]">
          Kümülatif kar/zarar
        </h3>
        <div className="h-[200px] min-h-[200px] w-full min-w-0">
          <ResponsiveContainer width="100%" height={200} minWidth={0}>
            <LineChart data={series} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={GRID.stroke} vertical={false} />
              <XAxis dataKey="label" tick={TICK} interval="preserveStartEnd" minTickGap={28} />
              <YAxis tick={TICK} width={52} tickFormatter={(v) => fmtCurrency(Number(v), true)} />
              <Tooltip
                content={
                  <CurrencyTooltip />
                }
              />
              <Line
                type="monotone"
                dataKey="cumulative"
                name="Kümülatif"
                stroke="#7c3aed"
                strokeWidth={2}
                dot={false}
                animationDuration={1600}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </ScrollReveal>
    </div>
  );
}
