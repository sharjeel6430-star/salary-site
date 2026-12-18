// v28 (from v26.6 Batch 1): direct-answer leads and FAQs for the /salary, /hourly and /take-home hubs.
// Every figure is worked out by the calculator, so the text stays right when the rates change.
import { calculate, gbp, TAX_YEAR } from "./tax.ts";
import { grossForTakeHome } from "./reverse.ts";
import { MIN_WAGE } from "./site.ts";

export type Faq = { q: string; a: string };
const Y = TAX_YEAR.label;
const HOURS = 37.5;

export function salaryHub(): { lead: string; faqs: Faq[] } {
  const r35 = calculate({ gross: 35000 });
  const r50 = calculate({ gross: 50000 });
  const after = (s: number, t: number) =>
    `On a ${gbp(s, 0)} salary you take home ${gbp(t)} a year, which is ${gbp(t / 12)} a month, after Income Tax and National Insurance on a standard 1257L tax code with no student loan or pension.`;
  return {
    lead: `For example, £35,000 a year is ${gbp(r35.takeHome / 12)} a month take-home in ${Y}.`,
    faqs: [
      { q: `How much is £35,000 a year after tax in ${Y}?`, a: after(35000, r35.takeHome) },
      { q: `How much is £50,000 a year after tax in ${Y}?`, a: after(50000, r50.takeHome) },
      {
        q: "What deductions are included in this salary after tax table?",
        a: "Every figure in the table deducts Income Tax and employee National Insurance for England, Wales and Northern Ireland on the standard 1257L tax code. Student loan repayments and pension contributions are not included; open any salary for those scenarios and the Scottish figures.",
      },
      {
        q: "Is take-home pay different in Scotland?",
        a: "Yes. Scotland sets its own Income Tax bands, so take-home pay on the same salary differs from England, Wales and Northern Ireland. Each salary page shows the Scottish figure alongside the standard one.",
      },
    ],
  };
}

export function hourlyHub(): { lead: string; faqs: Faq[] } {
  const a15 = 15 * HOURS * 52;
  const r15 = calculate({ gross: a15 });
  const aNlw = MIN_WAGE.nlw * HOURS * 52;
  const rNlw = calculate({ gross: aNlw });
  return {
    lead: `£15 an hour is ${gbp(a15, 0)} a year, about ${gbp(r15.takeHome / 12)} a month take-home.`,
    faqs: [
      {
        q: "How much is £15 an hour a year in the UK?",
        a: `At £15 an hour for ${HOURS} hours a week, you earn ${gbp(a15, 0)} a year before tax, or about ${gbp(r15.takeHome / 12)} a month take-home after Income Tax and National Insurance in ${Y} (standard tax code, no student loan or pension).`,
      },
      {
        q: "How much is the minimum wage a year full-time?",
        a: `The National Living Wage is ${gbp(MIN_WAGE.nlw)} an hour for workers aged 21 and over from April 2026. At ${HOURS} hours a week that is ${gbp(aNlw, 0)} a year before tax, or about ${gbp(rNlw.takeHome / 12)} a month take-home.`,
      },
      {
        q: "How do I convert an hourly rate to a salary?",
        a: `Multiply the hourly rate by your contracted hours a week, then by 52 paid weeks. For example, £15 an hour at ${HOURS} hours a week is £15 × ${HOURS} × 52 = ${gbp(a15, 0)} a year before tax.`,
      },
      {
        q: "How do I calculate an hourly rate from an annual salary?",
        a: `Divide the salary by 52 weeks, then by your weekly hours. For example, £30,000 ÷ 52 ÷ ${HOURS} = ${gbp(30000 / 52 / HOURS)} an hour before tax. On a 40-hour week the same salary is ${gbp(30000 / 52 / 40)} an hour.`,
      },
      {
        q: "What is the real Living Wage in 2026/27?",
        a: "The real Living Wage, announced on 15 October 2026, is £14.10 an hour across the UK and £15.45 an hour in London. It is voluntary and paid by accredited employers, unlike the legal National Living Wage of £12.71.",
      },
      {
        q: "What hours is this hourly to salary table based on?",
        a: `Every figure assumes ${HOURS} hours a week and 52 paid weeks a year. If you work different hours, use the hourly wage calculator to enter your exact hours and get your own annual salary and take-home pay.`,
      },
    ],
  };
}

export function takeHomeHub(): { lead: string; faqs: Faq[] } {
  const g3000 = grossForTakeHome(36000);
  const g2500 = grossForTakeHome(30000);
  return {
    lead: `To take home £3,000 a month in ${Y} you need a salary of about ${gbp(g3000, 0)}.`,
    faqs: [
      {
        q: `What salary do I need to take home £3,000 a month in ${Y}?`,
        a: `To take home £3,000 a month (£36,000 a year) in England, Wales or Northern Ireland on a standard 1257L tax code, you need a salary of about ${gbp(g3000, 0)} a year before Income Tax and National Insurance, with no student loan or pension.`,
      },
      {
        q: `What salary do I need to take home £2,500 a month in ${Y}?`,
        a: `To take home £2,500 a month (£30,000 a year) on a standard 1257L tax code, you need a salary of about ${gbp(g2500, 0)} a year before Income Tax and National Insurance, with no student loan or pension.`,
      },
      {
        q: "How is the salary needed for a monthly take-home amount worked out?",
        a: `The calculation runs the normal take-home sum in reverse: it finds the gross salary that leaves exactly your target amount after Income Tax and employee National Insurance in ${Y}. Student loan repayments and pension contributions would mean you need a higher salary for the same take-home pay.`,
      },
      {
        q: "Is the salary needed different in Scotland?",
        a: "Yes. Scotland has its own Income Tax bands, so the gross salary needed for the same monthly take-home amount differs. Use the Scotland salary calculator for Scottish figures.",
      },
    ],
  };
}
