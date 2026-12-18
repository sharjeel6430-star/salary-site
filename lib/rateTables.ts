import { TAX_YEAR, TAX_YEAR_2025, gbp } from "./tax.ts";

// Rows for the homepage rate tables, built from the same tax config the calculator uses,
// so the tables can never drift from the calculations.

type Cfg = typeof TAX_YEAR | typeof TAX_YEAR_2025;

export interface RateRow {
  label: string;
  rate: string;
  current: string;
  previous: string;
}

const pctText = (r: number) => `${+(r * 100).toFixed(2)}%`;

// Income above this has no Personal Allowance left, so the top bands are quoted from it.
const allowanceGone = (c: Cfg) => c.taperThreshold + 2 * c.personalAllowance;

function bandRanges(c: Cfg, region: "ruk" | "scotland"): string[] {
  const pa = c.personalAllowance;
  const cap = allowanceGone(c);
  const bands = c.bands[region];
  let prevTop: number = pa;
  return bands.map((b) => {
    const top = Math.min(pa + b.upTo, cap);
    const text = b.upTo === Infinity ? `Over ${gbp(prevTop, 0)}` : `${gbp(prevTop + 1, 0)} – ${gbp(top, 0)}`;
    prevTop = top;
    return text;
  });
}

export function incomeTaxRows(region: "ruk" | "scotland", cur: Cfg = TAX_YEAR, prev: Cfg = TAX_YEAR_2025): RateRow[] {
  const now = bandRanges(cur, region);
  const before = bandRanges(prev, region);
  return [
    {
      label: "Personal Allowance",
      rate: "0%",
      current: `Up to ${gbp(cur.personalAllowance, 0)}`,
      previous: `Up to ${gbp(prev.personalAllowance, 0)}`,
    },
    ...cur.bands[region].map((b, i) => ({
      label: b.name,
      rate: pctText(b.rate),
      current: now[i],
      previous: before[i],
    })),
  ];
}

export function nationalInsuranceRows(cur: Cfg = TAX_YEAR, prev: Cfg = TAX_YEAR_2025): RateRow[] {
  const f = (c: Cfg) => ({
    below: `Up to ${gbp(c.ni.primaryThreshold, 0)}`,
    main: `${gbp(c.ni.primaryThreshold + 1, 0)} – ${gbp(c.ni.upperEarningsLimit, 0)}`,
    upper: `Over ${gbp(c.ni.upperEarningsLimit, 0)}`,
    employer: `Over ${gbp(c.ni.employerThreshold, 0)}`,
  });
  const a = f(cur);
  const b = f(prev);
  return [
    { label: "Employee: below the threshold", rate: "0%", current: a.below, previous: b.below },
    { label: "Employee: main rate", rate: pctText(cur.ni.mainRate), current: a.main, previous: b.main },
    { label: "Employee: above the upper limit", rate: pctText(cur.ni.upperRate), current: a.upper, previous: b.upper },
    { label: "Employer", rate: pctText(cur.ni.employerRate), current: a.employer, previous: b.employer },
  ];
}

const loanText = (threshold: number) => (Number.isFinite(threshold) ? gbp(threshold, 0) : "Repayments start April 2026");

export function studentLoanRows(cur: Cfg = TAX_YEAR, prev: Cfg = TAX_YEAR_2025): RateRow[] {
  return [
    { label: "Plan 1", rate: pctText(cur.studentLoans.plan1.rate), current: loanText(cur.studentLoans.plan1.threshold), previous: loanText(prev.studentLoans.plan1.threshold) },
    { label: "Plan 2", rate: pctText(cur.studentLoans.plan2.rate), current: loanText(cur.studentLoans.plan2.threshold), previous: loanText(prev.studentLoans.plan2.threshold) },
    { label: "Plan 4 (Scotland)", rate: pctText(cur.studentLoans.plan4.rate), current: loanText(cur.studentLoans.plan4.threshold), previous: loanText(prev.studentLoans.plan4.threshold) },
    { label: "Plan 5", rate: pctText(cur.studentLoans.plan5.rate), current: loanText(cur.studentLoans.plan5.threshold), previous: loanText(prev.studentLoans.plan5.threshold) },
    { label: "Postgraduate Loan", rate: pctText(cur.postgraduateLoan.rate), current: loanText(cur.postgraduateLoan.threshold), previous: loanText(prev.postgraduateLoan.threshold) },
  ];
}
