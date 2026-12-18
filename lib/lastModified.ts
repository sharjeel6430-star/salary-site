import { MONTHLY_TARGETS, monthlyPath } from "./reverse.ts";
// Real "last updated" dates for the sitemap. Pages whose content changed get the date of that change; everything
// else keeps the date of the last site-wide release. Update this when content changes, rather than stamping every
// page with the build time (which tells Google nothing).
import { SALARY_INSIGHTS } from "./salaryInsights.ts";
import { HOURLY_INSIGHTS } from "./hourlyInsights.ts";
import { salaryPath, SALARY_PAGES } from "./site.ts";
import { HOURLY_COPY } from "./pageCopy.ts";
import { hourlyPath, HOURLY_RATES } from "./hourly.ts";
import { TIER_SALARY_PAGES, TIER_HOURLY_PAGES } from "./metaOverrides.ts";
import { NHS_BANDS } from "./nhs.ts";

export const BASELINE_DATE = "2026-11-14"; // v12, the last release that touched every calculator

const CHANGED_2026_11_19 = [
  "/",
  "/salary",
  "/guides",
  "/guides/national-insurance-explained",
  "/guides/student-loan-repayments",
  "/guides/salary-sacrifice-pension",
  "/guides/uk-tax-bands-2026-27",
  "/methodology",
  "/author/sharjeel",
  "/data/uk-take-home-pay-2026-27",
  ...SALARY_INSIGHTS.map((i) => salaryPath(i.salary)),
  ...HOURLY_INSIGHTS.map((i) => hourlyPath(i.rate)),
];

const CHANGED_2026_11_20 = ["/", "/guides", "/research/income-tax-threshold-freeze-2026"];

const CHANGED_2026_11_21 = [
  "/national-insurance-calculator",
  "/self-employed-tax-calculator",
  "/company-car-tax-calculator",
  "/guides/national-insurance-explained",
  "/payslip-checker",
  "/electric-car-salary-sacrifice-calculator",
  "/corporation-tax-calculator",
  "/calculators",
  "/methodology",
  "/capital-gains-tax-calculator",
  "/stamp-duty-calculator",
  "/mortgage-calculator",
  "/dividend-tax-calculator",
];

// v21: page copy for 27 pages; median full-time salary updated to April 2026 (in the FAQ on every salary page).
// v22: Child Benefit 53-week correction + "similar salaries" nearest-first fix (touches every salary page).
const CHANGED_2026_11_24 = [
  "/methodology",
  "/child-benefit-calculator",
  ...SALARY_PAGES.map((n) => salaryPath(n)),
  ...Object.keys(HOURLY_COPY).map((r) => hourlyPath(Number(r))),
  hourlyPath(20),
  hourlyPath(21.5),
];

// v23: guest guide from LWR Group, listed under "Guest contributions" on /guides.
const CHANGED_2026_11_25 = ["/guides", "/guides/executor-six-month-budget"];

// v24 (10 Dec 2026): page copy added for 4 salary pages (28500, 40500, 42500, 54500) and 2 hourly pages (10.85, 32).
// v25 (12 Dec 2026): worked example and watch-out text on every salary page (lib/pageCopyAuto.ts); six off-topic tools set to noindex.
// v28 (12 Dec 2026): merge of v27 with the v24 SEO pass: tax code and tax year guides, NHS pay bands hub rebuilt,
// tax-position section on every hourly page (salary pages keep the v25 worked example).
const CHANGED_2026_12_12 = [
  "/guides", "/guides/tax-code-1257l", "/guides/tax-year-dates", "/nhs-pay-bands",
  // v29: P45 and PAYE guides, teacher pay scales, average salary in London, NHS band pages and calculator.
  "/guides/p45", "/guides/paye", "/teacher-pay-scales", "/average-salary-london", "/nhs-take-home-pay-calculator",
  ...NHS_BANDS.map((b) => `/nhs-pay-bands/${b.slug}`),
  ...SALARY_PAGES.map((n) => salaryPath(n)),
  ...HOURLY_RATES.map((r) => hourlyPath(r)),
];

const CHANGED_2026_12_10 = [
  "/salary/28500-after-tax", "/salary/40500-after-tax", "/salary/42500-after-tax", "/salary/54500-after-tax", hourlyPath(10.85), hourlyPath(32),
  // v24 also: rewritten titles and descriptions for the Tier 1 and Tier 2 pages (lib/metaOverrides.ts TIER_*).
  ...TIER_SALARY_PAGES.map((n) => salaryPath(n)),
  ...TIER_HOURLY_PAGES.map((r) => hourlyPath(r)),
];

// v30 (18 Dec 2026): SEO fixes on top of live v29.3. A closing summary line on every salary, hourly, take-home, NHS band
// and calculator page; descriptions cut to 960px; intro links moved below the first 200 words; related links added;
// threshold freeze charts and data pack restored.
const CHANGED_2026_12_18 = [
  "/salary-guides", "/editorial-policy",
  "/guides/student-loan-repayments",
  "/", "/about", "/capital-gains-tax-calculator", "/child-benefit-calculator", "/company-car-tax-calculator", "/compare-salaries", "/corporation-tax-calculator", "/data/uk-take-home-pay-2026-27", "/dividend-tax-calculator", "/doctor-take-home-pay-calculator", "/electric-car-salary-sacrifice-calculator", "/fuel-cost-calculator", "/guides/executor-six-month-budget", "/guides/paye", "/guides/tax-code-1257l", "/guides/tax-year-dates", "/hourly", "/hourly-to-salary", "/methodology", "/mileage-calculator", "/minimum-wage-calculator", "/monthly-salary-calculator", "/mortgage-calculator", "/national-insurance-calculator", "/net-to-gross-salary-calculator", "/nhs-take-home-pay-calculator", "/payslip-checker", "/pension-calculator", "/pro-rata-holiday-calculator", "/pro-rata-salary-calculator", "/redundancy-pay-calculator", "/research/income-tax-threshold-freeze-2026", "/salary", "/salary-sacrifice-calculator", "/scotland-salary-calculator", "/self-employed-tax-calculator", "/stamp-duty-calculator", "/statutory-sick-pay-calculator", "/take-home", "/teacher-take-home-pay-calculator",
  ...NHS_BANDS.map((b) => `/nhs-pay-bands/${b.slug}`),
  ...SALARY_PAGES.map((n) => salaryPath(n)),
  ...HOURLY_RATES.map((r) => hourlyPath(r)),
  ...MONTHLY_TARGETS.map(monthlyPath),
];

const DATES: Record<string, string> = {
  ...Object.fromEntries(CHANGED_2026_11_19.map((p) => [p, "2026-11-19"])),
  ...Object.fromEntries(CHANGED_2026_11_20.map((p) => [p, "2026-11-20"])),
  ...Object.fromEntries(CHANGED_2026_11_21.map((p) => [p, "2026-11-21"])),
  ...Object.fromEntries(CHANGED_2026_11_24.map((p) => [p, "2026-11-24"])),
  ...Object.fromEntries(CHANGED_2026_11_25.map((p) => [p, "2026-11-25"])),
  ...Object.fromEntries(CHANGED_2026_12_10.map((p) => [p, "2026-12-10"])),
  ...Object.fromEntries(CHANGED_2026_12_12.map((p) => [p, "2026-12-12"])),
  ...Object.fromEntries(CHANGED_2026_12_18.map((p) => [p, "2026-12-18"])),
};

export function lastModified(path: string): Date {
  return new Date(`${DATES[path] ?? BASELINE_DATE}T00:00:00Z`);
}

export const CHANGED_PATHS = Object.keys(DATES);
