// v31 (Dec 2026): extra sections for every "£X an hour" page, worked out from the rate so each page reads differently.
// Pay by period (England/Wales/NI and Scotland), overtime, and how the rate compares with the legal and voluntary
// wage rates and the UK median.
import { calculate, gbp, TAX_YEAR } from "./tax.ts";
import { MEDIAN_FULL_TIME, MIN_WAGE } from "./site.ts";
import { NLW_NEXT, rateLabel } from "./hourlyFaqs.ts";

export const HOURS = 37.5;
export const WEEKS = 52;

// Real Living Wage (Living Wage Foundation, voluntary, age 18+). 2026/27 rates announced 15 Oct 2026, employers
// have until 1 May 2027. Earlier rates: 2025/26 £13.45 / £14.80 (22 Oct 2025); 2024/25 £12.60 / £13.85.
export const REAL_LIVING_WAGE = { uk: 14.1, london: 15.45, announced: "15 October 2026", prevUk: 13.45, prevLondon: 14.8, olderUk: 12.6 };
export const NLW_PREVIOUS = 12.21; // National Living Wage, 1 April 2025 to 31 March 2026 (21 and over)
export const MEDIAN_HOURLY = MEDIAN_FULL_TIME.amount / (HOURS * WEEKS);

/** A short note for rates that are an official or well-known wage rate; null otherwise. */
export function rateNote(rate: number): string | null {
  const is = (x: number) => Math.abs(rate - x) < 0.001;
  if (is(MIN_WAGE.nlw)) return "This is the National Living Wage for workers aged 21 and over from 1 April 2026.";
  if (is(MIN_WAGE.age18to20)) return "This is the National Minimum Wage for 18 to 20 year olds from 1 April 2026.";
  if (is(MIN_WAGE.age16to17)) return "This is the National Minimum Wage for 16 and 17 year olds, and the apprentice rate, from 1 April 2026.";
  if (is(NLW_NEXT)) return "This is the National Living Wage for workers aged 21 and over from 1 April 2027.";
  if (is(NLW_PREVIOUS)) return `This was the National Living Wage from April 2025 to March 2026. It rose to ${gbp(MIN_WAGE.nlw)} on 1 April 2026.`;
  if (is(REAL_LIVING_WAGE.uk)) return `This is the real Living Wage outside London, announced on ${REAL_LIVING_WAGE.announced}. It is voluntary: accredited employers pay it.`;
  if (is(REAL_LIVING_WAGE.london)) return `This is the London Living Wage, announced on ${REAL_LIVING_WAGE.announced}. It is voluntary: accredited employers pay it.`;
  if (is(REAL_LIVING_WAGE.prevUk)) return `This was the real Living Wage outside London for 2025/26. It rose to ${gbp(REAL_LIVING_WAGE.uk)} in October 2026.`;
  if (is(REAL_LIVING_WAGE.prevLondon)) return `This was the London Living Wage for 2025/26. It rose to ${gbp(REAL_LIVING_WAGE.london)} in October 2026.`;
  if (is(REAL_LIVING_WAGE.olderUk)) return `This was the real Living Wage outside London for 2024/25 (now ${gbp(REAL_LIVING_WAGE.uk)}).`;
  return null;
}

export type PeriodRow = { period: string; gross: number; takeHome: number; scotland: number };

/** Gross and take-home by period, full time, for England/Wales/NI and Scotland. */
export function periods(rate: number): PeriodRow[] {
  const annual = rate * HOURS * WEEKS;
  const ruk = calculate({ gross: annual, hoursPerWeek: HOURS }).takeHome;
  const sco = calculate({ gross: annual, hoursPerWeek: HOURS, region: "scotland" }).takeHome;
  const rows: [string, number][] = [["Year", 1], ["Month", 12], ["Week", WEEKS], ["Day (7.5 hours)", WEEKS * 5]];
  return rows.map(([period, d]) => ({ period, gross: annual / d, takeHome: ruk / d, scotland: sco / d }));
}

export type OvertimeRow = { label: string; multiplier: number; rate: number; extraMonth: number };

/** Overtime rates and what 5 extra hours a week add to take-home pay each month, after tax and NI. */
export function overtime(rate: number): OvertimeRow[] {
  const base = calculate({ gross: rate * HOURS * WEEKS }).takeHome;
  return [
    { label: "Time and a quarter", multiplier: 1.25 },
    { label: "Time and a half", multiplier: 1.5 },
    { label: "Double time", multiplier: 2 },
  ].map(({ label, multiplier }) => {
    const r = rate * multiplier;
    const extra = calculate({ gross: rate * HOURS * WEEKS + r * 5 * WEEKS }).takeHome - base;
    return { label, multiplier, rate: r, extraMonth: extra / 12 };
  });
}

export type CompareRow = { name: string; rate: number; diffHour: number; diffYear: number };

/** The rate against the minimum wage, the April 2027 minimum, the real Living Wage and the UK median. */
export function comparisons(rate: number): CompareRow[] {
  const list: [string, number][] = [
    [`National Living Wage (21+, from April 2026)`, MIN_WAGE.nlw],
    [`National Living Wage from April 2027`, NLW_NEXT],
    [`Real Living Wage, UK (voluntary)`, REAL_LIVING_WAGE.uk],
    [`London Living Wage (voluntary)`, REAL_LIVING_WAGE.london],
    [`UK median full-time pay (${MEDIAN_FULL_TIME.date})`, MEDIAN_HOURLY],
  ];
  return list.map(([name, r]) => ({ name, rate: r, diffHour: rate - r, diffYear: (rate - r) * HOURS * WEEKS }));
}

/** One sentence placing the rate against the UK median, for the comparison section. */
export function medianSentence(rate: number): string {
  const pct = Math.round((rate / MEDIAN_HOURLY - 1) * 100);
  const r = rateLabel(rate);
  if (Math.abs(pct) < 2) return `${r} an hour is close to the UK median for full-time employees, about ${gbp(MEDIAN_HOURLY)} an hour (${gbp(MEDIAN_FULL_TIME.amount, 0)} a year).`;
  return pct > 0
    ? `${r} an hour is ${pct}% above the UK median for full-time employees, which works out at about ${gbp(MEDIAN_HOURLY)} an hour (${gbp(MEDIAN_FULL_TIME.amount, 0)} a year).`
    : `${r} an hour is ${Math.abs(pct)}% below the UK median for full-time employees, which works out at about ${gbp(MEDIAN_HOURLY)} an hour (${gbp(MEDIAN_FULL_TIME.amount, 0)} a year).`;
}

/** Text for the pay chart's alt attribute and caption. */
export function chartAlt(rate: number): string {
  const annual = rate * HOURS * WEEKS;
  const r = calculate({ gross: annual, hoursPerWeek: HOURS });
  return `${rateLabel(rate)} an hour is how much a year: chart of ${gbp(annual, 0)} gross pay split into ${gbp(r.takeHome, 0)} take-home, ${gbp(r.incomeTax, 0)} Income Tax and ${gbp(r.nationalInsurance, 0)} National Insurance in ${TAX_YEAR.label}`;
}

export const chartPath = (slug: string) => `/charts/hourly/${slug}.svg`;
