export const FX_RATE = 45.37;
export const API_USD = 0.85;
export const API_TL = Math.round(API_USD * FX_RATE * 100) / 100;

export const REVENUE_PARAMS = [
  { label: "Ortalama seans ücreti", value: "₺3.000" },
  { label: "Komisyon oranı", value: "%5" },
  { label: "Terapist başına aylık seans", value: "40" },
  { label: "Danışan başına aylık seans", value: "4" },
  { label: "Terapist başına ort. danışan", value: "10" },
  { label: "Terapist başına aylık komisyon", value: "₺6.000" },
] as const;

export const COST_PARAMS = [
  { label: "API maliyeti (USD)", value: "$0,85 / seans" },
  { label: "Dolar kuru", value: "45,37 ₺" },
  { label: "API maliyeti (TL)", value: "₺38,56 / seans" },
  { label: "Sabit altyapı (aylık)", value: "₺15.000" },
  { label: "Pazarlama (aylık)", value: "₺20.000" },
  { label: "Diğer giderler (aylık)", value: "₺10.000" },
  { label: "Toplam sabit taban (aylık)", value: "₺45.000", highlight: true },
] as const;

export type MonthRow = {
  month: number;
  label: string;
  therapists: number;
  revenue: number;
  apiCost: number;
  totalCost: number;
  net: number;
  cumulative: number;
  phase: 1 | 2 | 3;
};

export type PhaseSummary = {
  id: string;
  name: string;
  period: string;
  therapistRange: string;
  totalRevenue: number;
  totalCost: number;
  net: number;
};

export type KpiCard = {
  label: string;
  value: string;
  tone: "default" | "positive" | "negative" | "accent";
  sub?: string;
};

export type FinancialProjection = {
  months: MonthRow[];
  kpisRow1: KpiCard[];
  kpisRow2: KpiCard[];
  phases: PhaseSummary[];
  totals: { revenue: number; cost: number; net: number };
  chartLabels: string[];
  therapists: number[];
  revenue: number[];
  totalCost: number[];
  net: number[];
  cumulative: number[];
};

function therapistCount(month: number): number {
  if (month <= 0) return 0;
  if (month <= 12) return Math.round(150 * (month / 12) ** 1.8);
  if (month <= 24) {
    const t = (month - 12) / 12;
    return Math.round(150 + 350 * t ** 1.4);
  }
  const t = (month - 24) / 12;
  return Math.round(500 + 500 * t ** 1.2);
}

export function fmtCurrency(n: number, shorthand = false): string {
  const abs = Math.abs(Math.round(n));
  let s: string;
  if (shorthand) {
    if (abs >= 1_000_000) s = `${(abs / 1_000_000).toFixed(1)}M`;
    else if (abs >= 1000) s = `${(abs / 1000).toFixed(0)}K`;
    else s = `${abs}`;
  } else {
    s = abs.toLocaleString("tr-TR");
  }
  return `${n < 0 ? "-" : ""}₺${s}`;
}

function phaseForMonth(month: number): 1 | 2 | 3 {
  if (month <= 12) return 1;
  if (month <= 24) return 2;
  return 3;
}

function phaseAggregate(start: number, end: number, months: MonthRow[]) {
  let totalRevenue = 0;
  let totalCost = 0;
  for (let i = start - 1; i < end; i++) {
    totalRevenue += months[i].revenue;
    totalCost += months[i].totalCost;
  }
  return {
    totalRevenue,
    totalCost,
    net: totalRevenue - totalCost,
    maxTherapists: months[end - 1].therapists,
    minTherapists: months[start - 1].therapists,
  };
}

export function buildFinancialProjection(): FinancialProjection {
  const months: MonthRow[] = [];
  let cumulative = 0;

  const therapists: number[] = [];
  const revenue: number[] = [];
  const totalCost: number[] = [];
  const net: number[] = [];
  const cumulativeArr: number[] = [];
  const chartLabels: string[] = [];

  for (let i = 1; i <= 36; i++) {
    const t = therapistCount(i);
    const g = t * 40 * 3000 * 0.05;
    const api = Math.round(t * 40 * API_TL);
    const tm = Math.round(api + 15000 + 20000 + 10000);
    const n = Math.round(g - tm);
    cumulative += n;

    const row: MonthRow = {
      month: i,
      label: `Ay ${i}`,
      therapists: t,
      revenue: g,
      apiCost: api,
      totalCost: tm,
      net: n,
      cumulative: Math.round(cumulative),
      phase: phaseForMonth(i),
    };
    months.push(row);
    therapists.push(t);
    revenue.push(g);
    totalCost.push(tm);
    net.push(n);
    cumulativeArr.push(Math.round(cumulative));
    chartLabels.push(row.label);
  }

  const breakEvenMonth = net.findIndex((n) => n >= 0) + 1;
  const cumulativeBreakEvenMonth = cumulativeArr.findIndex((k) => k >= 0) + 1;

  const idx35 = 35;
  const totalRevenue = revenue.reduce((a, b) => a + b, 0);

  const kpisRow1: KpiCard[] = [
    {
      label: "Terapist (Ay 36)",
      value: therapists[idx35].toLocaleString("tr-TR"),
      tone: "default",
      sub: "3 yıl hedefi",
    },
    {
      label: "Aylık gelir (Ay 36)",
      value: fmtCurrency(revenue[idx35], true),
      tone: "positive",
    },
    {
      label: "Aylık maliyet (Ay 36)",
      value: fmtCurrency(totalCost[idx35], true),
      tone: "negative",
      sub: "Personel hariç",
    },
    {
      label: "Aylık net kâr (Ay 36)",
      value: fmtCurrency(net[idx35], true),
      tone: "positive",
    },
  ];

  const kpisRow2: KpiCard[] = [
    {
      label: "Kümülatif K/Z (Ay 36)",
      value: fmtCurrency(cumulativeArr[idx35], true),
      tone: cumulativeArr[idx35] >= 0 ? "positive" : "negative",
    },
    {
      label: "Aylık kara geçiş",
      value: breakEvenMonth > 0 ? `Ay ${breakEvenMonth}` : "—",
      tone: "accent",
      sub: "İlk kârlı ay",
    },
    {
      label: "Toplam kara geçiş",
      value: cumulativeBreakEvenMonth > 0 ? `Ay ${cumulativeBreakEvenMonth}` : "36+ ay",
      tone: "accent",
      sub: "Yatırım geri dönüşü",
    },
    {
      label: "3Y toplam gelir",
      value: fmtCurrency(totalRevenue, true),
      tone: "positive",
    },
  ];

  const p1 = phaseAggregate(1, 12, months);
  const p2 = phaseAggregate(13, 24, months);
  const p3 = phaseAggregate(25, 36, months);

  const phases: PhaseSummary[] = [
    {
      id: "p1",
      name: "Faz 1 — Tohum",
      period: "Ay 1-12",
      therapistRange: `0 → ${p1.maxTherapists.toLocaleString("tr-TR")}`,
      totalRevenue: p1.totalRevenue,
      totalCost: p1.totalCost,
      net: p1.net,
    },
    {
      id: "p2",
      name: "Faz 2 — Büyüme",
      period: "Ay 13-24",
      therapistRange: `${p2.minTherapists.toLocaleString("tr-TR")} → ${p2.maxTherapists.toLocaleString("tr-TR")}`,
      totalRevenue: p2.totalRevenue,
      totalCost: p2.totalCost,
      net: p2.net,
    },
    {
      id: "p3",
      name: "Faz 3 — Olgunluk",
      period: "Ay 25-36",
      therapistRange: `${p3.minTherapists.toLocaleString("tr-TR")} → ${p3.maxTherapists.toLocaleString("tr-TR")}`,
      totalRevenue: p3.totalRevenue,
      totalCost: p3.totalCost,
      net: p3.net,
    },
  ];

  const totalCostSum = totalCost.reduce((a, b) => a + b, 0);

  return {
    months,
    kpisRow1,
    kpisRow2,
    phases,
    totals: {
      revenue: totalRevenue,
      cost: totalCostSum,
      net: totalRevenue - totalCostSum,
    },
    chartLabels,
    therapists,
    revenue,
    totalCost,
    net,
    cumulative: cumulativeArr,
  };
}

export const PROJECTION = buildFinancialProjection();
