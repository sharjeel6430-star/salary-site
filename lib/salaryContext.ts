// v23 (12 Dec 2026): a section for every salary and hourly page that is worked out from the salary itself.
// Neighbouring pages (e.g. £73,000 and £74,000) were the same text with different numbers, so Google
// often ranked the neighbour. These paragraphs change with the tax band, the distance to the next
// threshold, the £100k allowance taper, the Child Benefit charge and the student loan plans.
import { calculate, gbp, TAX_YEAR } from "./tax.ts";
import { HICBC, hicbcPercent } from "./childBenefit.ts";
import { MEDIAN_FULL_TIME } from "./site.ts";

export interface RaiseRow {
  label: string;
  newSalary: number;
  extraYear: number;
  extraMonth: number;
}

export interface SalaryContext {
  band: "none" | "basic" | "higher" | "taper" | "additional";
  bandLabel: string;
  paragraphs: string[];
  raises: RaiseRow[];
  keepPence: number; // pence kept from each of the next £1,000
  extraOnThousand: number;
}

const PA = TAX_YEAR.personalAllowance; // 12,570
const HIGHER_FROM = PA + TAX_YEAR.bands.ruk[0].upTo; // 50,270
const TAPER_FROM = TAX_YEAR.taperThreshold; // 100,000
const ADDITIONAL_FROM = TAX_YEAR.bands.ruk[1].upTo; // 125,140 (no allowance left by then)

export function salaryContext(salary: number): SalaryContext {
  const s = gbp(salary, 0);
  const r = calculate({ gross: salary });
  const plusK = calculate({ gross: salary + 1000 });
  const extraOnThousand = plusK.takeHome - r.takeHome;
  const keepPence = Math.round(extraOnThousand / 10);
  const p: string[] = [];
  let band: SalaryContext["band"];
  let bandLabel: string;

  if (salary <= PA) {
    band = "none";
    bandLabel = "below the Personal Allowance";
    p.push(
      `All of ${s} falls inside the ${gbp(PA, 0)} Personal Allowance, so you pay no Income Tax and no employee National Insurance in ${TAX_YEAR.label}. ` +
        `Tax starts only on pay above ${gbp(PA, 0)}, which is ${gbp(PA - salary, 0)} more than you earn now.`
    );
  } else if (salary <= HIGHER_FROM) {
    band = "basic";
    bandLabel = "a basic-rate taxpayer";
    const room = HIGHER_FROM - salary;
    p.push(
      `At ${s} you are a basic-rate taxpayer. The first ${gbp(PA, 0)} is tax-free and the remaining ${gbp(salary - PA, 0)} is taxed at 20%, plus 8% National Insurance. ` +
        (room > 0
          ? `You are ${gbp(room, 0)} below the ${gbp(HIGHER_FROM, 0)} higher-rate threshold, so a pay rise of up to ${gbp(room, 0)} is taxed at a combined 28% and you keep 72p of each extra pound.`
          : `You are exactly at the ${gbp(HIGHER_FROM, 0)} higher-rate threshold, so every extra pound is taxed at 40% plus 2% National Insurance.`)
    );
  } else if (salary <= TAPER_FROM) {
    band = "higher";
    bandLabel = "a higher-rate taxpayer";
    p.push(
      `At ${s} you are a higher-rate taxpayer. ${gbp(salary - HIGHER_FROM, 0)} of your salary sits above the ${gbp(HIGHER_FROM, 0)} threshold and is taxed at 40%, with National Insurance at 2% on that slice instead of 8%. ` +
        `You keep 58p of each extra pound until ${gbp(TAPER_FROM, 0)}, which is ${gbp(TAPER_FROM - salary, 0)} above your salary.`
    );
  } else if (salary < ADDITIONAL_FROM) {
    band = "taper";
    bandLabel = "in the £100,000 allowance taper";
    const lost = PA - r.personalAllowance;
    p.push(
      `At ${s} you are in the £100,000 tax trap. You lose £1 of Personal Allowance for every £2 earned over ${gbp(TAPER_FROM, 0)}, so ${gbp(lost, 0)} of your allowance has gone and the pay between ${gbp(TAPER_FROM, 0)} and ${gbp(ADDITIONAL_FROM, 0)} is taxed at an effective 60%, plus 2% National Insurance. ` +
        `Paying ${gbp(salary - TAPER_FROM, 0)} into a pension through salary sacrifice would bring your adjusted net income back to ${gbp(TAPER_FROM, 0)} and restore the full ${gbp(PA, 0)} allowance.`
    );
  } else {
    band = "additional";
    bandLabel = "an additional-rate taxpayer";
    p.push(
      `At ${s} you are an additional-rate taxpayer. Your Personal Allowance is fully withdrawn, and the ${gbp(salary - ADDITIONAL_FROM, 0)} above ${gbp(ADDITIONAL_FROM, 0)} is taxed at 45%, plus 2% National Insurance, so you keep 53p of each extra pound.`
    );
  }

  // Comparison with the median full-time salary.
  const vsMedian = (salary - MEDIAN_FULL_TIME.amount) / MEDIAN_FULL_TIME.amount;
  if (Math.abs(vsMedian) < 0.02) {
    p.push(`${s} is almost exactly the median full-time UK salary of ${gbp(MEDIAN_FULL_TIME.amount, 0)} (ONS, ${MEDIAN_FULL_TIME.date}).`);
  } else {
    p.push(
      `${s} is ${Math.round(Math.abs(vsMedian) * 100)}% ${vsMedian > 0 ? "above" : "below"} the median full-time UK salary of ${gbp(MEDIAN_FULL_TIME.amount, 0)} (ONS, ${MEDIAN_FULL_TIME.date}), a gap of ${gbp(Math.abs(salary - MEDIAN_FULL_TIME.amount), 0)} a year.`
    );
  }

  // Student loan plans that take a deduction at this salary.
  const plans = Object.values(TAX_YEAR.studentLoans) as { label: string; threshold: number; rate: number }[];
  const repaying = plans.filter((pl) => salary > pl.threshold);
  if (repaying.length === 0) {
    p.push(`${s} is below every undergraduate student loan threshold for ${TAX_YEAR.label}, so you would make no student loan repayments.`);
  } else {
    // Plan 2 (England and Wales, 2012–2023 starters) is the most common loan, so it is the example where it applies.
    const lowest = repaying.find((pl) => pl.label === "Plan 2") ?? repaying.reduce((a, b) => (a.threshold < b.threshold ? a : b));
    const monthly = ((salary - lowest.threshold) * lowest.rate) / 12;
    const notYet = plans.filter((pl) => salary <= pl.threshold).map((pl) => pl.label);
    p.push(
      `With a ${lowest.label} student loan you repay 9% of pay above ${gbp(lowest.threshold, 0)}, which is about ${gbp(monthly)} a month at ${s}.` +
        (notYet.length ? ` You would not repay anything yet on ${notYet.join(" or ")}.` : "")
    );
  }

  // High Income Child Benefit Charge.
  if (salary > HICBC.threshold && salary < HICBC.upper) {
    p.push(
      `If you or your partner claim Child Benefit, the High Income Child Benefit Charge takes back ${hicbcPercent(salary)}% of it at ${s}, because it rises by 1% for every £200 over ${gbp(HICBC.threshold, 0)}. Pension contributions that lower your adjusted net income reduce the charge.`
    );
  } else if (salary >= HICBC.upper && salary <= HICBC.upper + 20000) {
    p.push(`At ${s} the High Income Child Benefit Charge would take back all of any Child Benefit claimed in your household, because your income is over ${gbp(HICBC.upper, 0)}.`);
  }

  const raises: RaiseRow[] = [0.03, 0.05, 0.1].map((pc) => {
    const ns = Math.round(salary * (1 + pc));
    const extraYear = calculate({ gross: ns }).takeHome - r.takeHome;
    return { label: `${Math.round(pc * 100)}% pay rise`, newSalary: ns, extraYear, extraMonth: extraYear / 12 };
  });

  return { band, bandLabel, paragraphs: p, raises, keepPence, extraOnThousand };
}
