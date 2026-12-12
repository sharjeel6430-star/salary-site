// Worked example and "watch out" text for every salary page that has no hand-written copy (lib/pageCopy.ts).
// Every figure is worked out from calculate() and TAX_YEAR, so it stays right when rates change each April.
// The "watch out" paragraph depends on the pay band, so pages in different bands say different things.
import { calculate, gbp, pct, TAX_YEAR } from "./tax.ts";
import { HICBC } from "./childBenefit.ts";

export interface AutoCopy {
  example: string;
  edge: string;
  link: { href: string; label: string };
}

const SACRIFICE = { href: "/salary-sacrifice-calculator", label: "Salary sacrifice calculator" };
const CHILD_BENEFIT = { href: "/child-benefit-calculator", label: "Child Benefit calculator" };
const SCOTLAND = { href: "/scotland-salary-calculator", label: "Scotland salary calculator" };
const HOME = { href: "/", label: "Salary calculator" };

const money = (n: number) => gbp(n, 0);

export function autoSalaryCopy(salary: number): AutoCopy {
  const PA = TAX_YEAR.personalAllowance;
  const higherFrom = PA + TAX_YEAR.bands.ruk[0].upTo; // £50,270
  const addFrom = TAX_YEAR.bands.ruk[1].upTo; // £125,140 (the Personal Allowance is fully gone by here)
  const r = calculate({ gross: salary });
  const rise = salary < 60000 ? 1000 : 5000;
  const up = calculate({ gross: salary + rise });
  const gain = up.takeHome - r.takeHome;
  const kept = Math.round((gain / rise) * 100);

  const example =
    `On ${money(salary)} you pay ${money(r.incomeTax)} Income Tax and ${money(r.nationalInsurance)} National Insurance, ` +
    `which leaves ${money(r.takeHome)} a year (${gbp(r.takeHome / 12)} a month). ` +
    `A ${money(rise)} pay rise to ${money(salary + rise)} would add ${money(gain)} a year (${gbp(gain / 12)} a month) to your take-home pay, so you keep about ${kept}p of every extra pound.`;

  let edge: string;
  let link = HOME;
  const plan2 = calculate({ gross: salary, studentPlan: "plan2" }).studentLoan;

  if (salary <= PA) {
    edge =
      `At ${money(salary)} you are ${money(PA - salary)} below the ${money(PA)} Personal Allowance and the National Insurance threshold, so you pay neither. ` +
      `If you have a second job, your allowance only applies once, so the second employer will usually tax that pay from the first pound.`;
  } else if (salary < higherFrom - 5000) {
    edge =
      (plan2 > 0
        ? `A Plan 2 student loan would take ${money(plan2)} a year (${gbp(plan2 / 12)} a month) on top of tax, because you are over the ${money(TAX_YEAR.studentLoans.plan2.threshold)} repayment threshold. `
        : `You are ${money(TAX_YEAR.studentLoans.plan2.threshold - salary)} under the ${money(TAX_YEAR.studentLoans.plan2.threshold)} Plan 2 repayment threshold, so a Plan 2 student loan would take nothing from your pay yet. `) +
      `These figures assume the standard tax code and no pension, so a workplace pension or a different tax code will change what lands in your account.`;
  } else if (salary < higherFrom) {
    edge =
      `You are ${money(higherFrom - salary)} below the ${money(higherFrom)} higher-rate threshold. Pay above that line is taxed at 40% plus 2% National Insurance, ` +
      `so a bonus or overtime that crosses it is worth less than the same money earned below it. A pension contribution can keep you under the line.`;
    link = SACRIFICE;
  } else if (salary < HICBC.threshold) {
    const over = salary - higherFrom;
    const cut = calculate({ gross: salary - over }).takeHome;
    edge =
      `${money(over)} of your pay is above the ${money(higherFrom)} higher-rate threshold and is taxed at 40% plus 2% National Insurance. ` +
      `Putting ${money(over)} into a pension through salary sacrifice would bring you back to the basic-rate line and cost you only ${money(r.takeHome - cut)} in take-home pay.`;
    link = SACRIFICE;
  } else if (salary <= HICBC.upper) {
    const pctCharge = Math.min(100, Math.floor((salary - HICBC.threshold) / HICBC.step));
    edge =
      `If you get Child Benefit, a ${money(salary)} income means a High Income Child Benefit Charge of ${pctCharge}% of the benefit you receive (1% for every £200 over ${money(HICBC.threshold)}). ` +
      `That is on top of the 42% you lose to tax and National Insurance on each extra pound, and a pension contribution lowers the income the charge is based on.`;
    link = CHILD_BENEFIT;
  } else if (salary < TAX_YEAR.taperThreshold) {
    edge =
      `The High Income Child Benefit Charge has reached 100% at this level, so Child Benefit is cancelled out unless you opt out of receiving it. ` +
      `You are ${money(TAX_YEAR.taperThreshold - salary)} below ${money(TAX_YEAR.taperThreshold)}, where your Personal Allowance starts to shrink.`;
    link = CHILD_BENEFIT;
  } else if (salary < addFrom) {
    edge =
      `Between ${money(TAX_YEAR.taperThreshold)} and ${money(addFrom)} your Personal Allowance falls by £1 for every £2 you earn. At ${money(salary)} it is down to ${money(r.personalAllowance)}, ` +
      `so your marginal rate here is ${pct(r.marginalRate, 0)}. A pension contribution can restore some of the allowance.`;
    link = SACRIFICE;
  } else {
    edge =
      `Above ${money(addFrom)} you have no Personal Allowance, and the additional rate of 45% applies to pay over that line. ` +
      `Your overall effective tax rate on ${money(salary)} is ${pct(r.effectiveRate)}, while your rate on the next pound is ${pct(r.marginalRate, 0)}.`;
  }

  // Scottish taxpayers pay different rates on the same salary, so every page points to the Scotland calculator
  // unless a more specific link was chosen above.
  if (link === HOME) link = SCOTLAND;
  return { example, edge, link };
}
