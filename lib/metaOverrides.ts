// Shorter, click-focused titles and descriptions for salary and hourly pages chosen from Search Console
// (pages with impressions but few clicks). Added v15, 19 Nov 2026, from Sharjeel's title_meta_updates.csv.
// The figures are worked out from calculate(), so they stay right when rates change. Titles stay at 60
// characters or less, descriptions at 160 or less (tests/metaOverrides.test.ts checks both).
import { calculate, gbp, TAX_YEAR } from "./tax.ts";

export const SALARY_META_PAGES = [24500, 25500, 26500, 27500, 30500, 31500, 32500, 33500, 34500, 35500, 36500, 38500, 39500, 42500, 45500, 47500];
export const HOURLY_META_PAGES = [10.85, 13.5, 14.5, 16.5, 17.5, 18.5, 19.5, 21.5, 24.5, 27.5];

// Tier 1 and Tier 2 pages (Search Console, 3 months to 7 Dec 2026, 10+ impressions) that had no override above.
// Same title and description templates as the lists above, so every figure still comes from calculate().
export const TIER_SALARY_PAGES = [11000, 12000, 13000, 15500, 16000, 16500, 17000, 17500, 18000, 18500, 19000, 19500, 20500, 21000, 21500, 22000, 22500, 23500, 24000, 26000, 28000, 28500, 29500, 31000, 33000, 37000, 37500, 38000, 39000, 40500, 41500, 43500, 44000, 44500, 45000, 46500, 47000, 48000, 48500, 52500, 53500, 54500, 55000, 55500, 56000, 56500, 57500, 58000, 58500, 60000, 70000, 103000, 400000, 500000];
export const TIER_HOURLY_PAGES = [12.5, 14, 15, 15.5, 20.5, 22, 22.5, 23.5, 25, 27, 28, 30, 32, 45];

const HOURS = 37.5;

// v28 (from v26.6): half-step salaries whose Search Console queries are "35.5k after tax uk" style, at positions 8-12.
// Their title, H1, description and lead start with that exact wording.
export const EXACT_QUERY_SALARIES = [35500, 25500, 52500, 30500];
export const exactQueryLabel = (salary: number) =>
  EXACT_QUERY_SALARIES.includes(salary) ? `${Number((salary / 1000).toFixed(1))}k` : null;

export function salaryMeta(salary: number): { title: string; description: string } | null {
  const q = exactQueryLabel(salary);
  if (q) {
    const r = calculate({ gross: salary });
    const s = gbp(salary, 0);
    const base = `${q} after tax UK: ${s} a year is ${gbp(r.takeHome, 0)} take-home (${gbp(r.takeHome / 12, 0)} a month, ${gbp(r.takeHome / 52, 0)} a week) after Income Tax and NI in ${TAX_YEAR.label}.`;
    return {
      title: `${q} After Tax UK ${TAX_YEAR.label}: ${gbp(r.takeHome, 0)} a Year, ${gbp(r.takeHome / 12, 0)} a Month`,
      description: [`${base} Scotland figures too.`, base].find((d) => d.length <= 155)!,
    };
  }
  if (!SALARY_META_PAGES.includes(salary) && !TIER_SALARY_PAGES.includes(salary)) return null;
  const r = calculate({ gross: salary });
  const s = gbp(salary, 0);
  return {
    title: [`${s} After Tax UK ${TAX_YEAR.label}: ${gbp(r.takeHome, 0)} a Year, ${gbp(r.takeHome / 12, 0)} a Month`, `${s} After Tax UK ${TAX_YEAR.label}: ${gbp(r.takeHome, 0)} a Year`].find((t) => t.length <= 60)!,
    description: `${s} a year is ${gbp(r.takeHome, 0)} take-home (${gbp(r.takeHome / 12, 0)} a month, ${gbp(r.takeHome / 52, 0)} a week) after Income Tax and NI in ${TAX_YEAR.label}. See Scotland, student loan and pension figures.`,
  };
}

export function hourlyMeta(rate: number): { title: string; description: string } | null {
  if (!HOURLY_META_PAGES.includes(rate) && !TIER_HOURLY_PAGES.includes(rate)) return null;
  const annual = rate * HOURS * 52;
  const r = calculate({ gross: annual });
  return {
    title: `${gbp(rate)} an Hour = ${gbp(annual, 0)} a Year (${gbp(r.takeHome, 0)} After Tax) ${TAX_YEAR.label}`,
    description: `${gbp(rate)} an hour is ${gbp(annual, 0)} a year gross on a ${HOURS}-hour week, or ${gbp(r.takeHome / 12, 0)} a month (${gbp(r.takeHome, 0)} a year) take-home after tax and NI in ${TAX_YEAR.label}. Hours table included.`,
  };
}
