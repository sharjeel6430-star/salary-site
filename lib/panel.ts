import { calculate } from "./tax.ts";
import type { TaxInput, TaxResult } from "./tax.ts";

// Pure helpers for the homepage result panel: pay-period tabs and the take-home chart.

export type View = "year" | "month" | "week" | "day" | "hour";

export const VIEWS: { key: View; label: string; unit: string }[] = [
  { key: "year", label: "Yearly", unit: "year" },
  { key: "month", label: "Monthly", unit: "month" },
  { key: "week", label: "Weekly", unit: "week" },
  { key: "day", label: "Daily", unit: "day" },
  { key: "hour", label: "Hourly", unit: "hour" },
];

// Same conventions as the breakdown table: 12 months, 52 weeks, 260 days; hours come from the hours-per-week setting.
export function viewDivisor(view: View, hoursPerWeek: number): number {
  switch (view) {
    case "year":
      return 1;
    case "month":
      return 12;
    case "week":
      return 52;
    case "day":
      return 260;
    case "hour":
      return 52 * (hoursPerWeek > 0 ? hoursPerWeek : 37.5);
  }
}

export interface ViewFigures {
  gross: number;
  pension: number;
  incomeTax: number;
  nationalInsurance: number;
  loans: number;
  deductions: number;
  takeHome: number;
}

export function viewFigures(r: TaxResult, view: View): ViewFigures {
  const d = viewDivisor(view, r.hoursPerWeek);
  const loans = r.studentLoan + r.postgraduateLoan;
  return {
    gross: r.gross / d,
    pension: r.pension / d,
    incomeTax: r.incomeTax / d,
    nationalInsurance: r.nationalInsurance / d,
    loans: loans / d,
    deductions: (r.gross - r.takeHome) / d,
    takeHome: r.takeHome / d,
  };
}

// The top of the chart's salary axis: a round number that leaves room above the visitor's own salary.
const AXIS_TOPS = [50_000, 75_000, 100_000, 150_000, 200_000, 300_000, 500_000, 1_000_000];
export function chartTop(gross: number): number {
  const want = Math.max(gross * 1.25, 1);
  for (const t of AXIS_TOPS) if (t >= want) return t;
  return Math.ceil(want / 1_000_000) * 1_000_000;
}

// Round tick values from 0 up to max, about `count` of them.
export function niceTicks(max: number, count = 4): number[] {
  if (!(max > 0)) return [0];
  const raw = max / count;
  const pow = Math.pow(10, Math.floor(Math.log10(raw)));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * pow).find((s) => s >= raw) ?? raw;
  const out: number[] = [];
  for (let v = 0; v <= max + step * 1e-9; v += step) out.push(Math.round(v * 100) / 100);
  return out;
}

export function compactGbp(n: number): string {
  const a = Math.abs(n);
  if (a >= 1_000_000) return `£${+(n / 1_000_000).toFixed(1)}m`;
  if (a >= 10_000) return `£${Math.round(n / 1000)}k`;
  if (a >= 1000) return `£${+(n / 1000).toFixed(1)}k`;
  if (a >= 100) return `£${Math.round(n)}`;
  return `£${+n.toFixed(2)}`;
}

export interface ChartPoint {
  gross: number;
  takeHome: number;
}

// Take-home at evenly spaced gross salaries from £0 to `top`, using the visitor's own settings.
export function chartSeries(input: Omit<TaxInput, "gross">, top: number, steps = 40): ChartPoint[] {
  const pts: ChartPoint[] = [];
  for (let i = 0; i <= steps; i++) {
    const gross = (top * i) / steps;
    pts.push({ gross, takeHome: calculate({ ...input, gross }).takeHome });
  }
  return pts;
}
