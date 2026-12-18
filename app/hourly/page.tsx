import type { Metadata } from "next";
import { Byline } from "@/components/Byline";
import Link from "next/link";
import { HOURLY_RATES, hourlyPath } from "@/lib/hourly";
import { MIN_WAGE, nearestSalaryPage, salaryPath } from "@/lib/site";
import { NOINDEX_TEMPLATED } from "@/lib/seoTiers";
import { rateLabel, NLW_NEXT } from "@/lib/hourlyFaqs";
import { HOURS, REAL_LIVING_WAGE, WEEKS } from "@/lib/hourlyExtras";
import { calculate, gbp, TAX_YEAR } from "@/lib/tax";
import { shortTitle } from "@/lib/titleOverrides";
import { hourlyHub } from "@/lib/hubFaqs";
import { JsonLd, Faqs, faqSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: shortTitle("/hourly"),
  description: `How much a year is your hourly rate? Annual salary and monthly take-home pay for every hourly wage from £8 to £100 in ${TAX_YEAR.label}.`,
  alternates: { canonical: "/hourly" },
};

const SALARIES = [20000, 25000, 28000, 30000, 35000, 40000, 45000, 50000, 60000];
const WAGE_RATES: [string, number][] = [
  ["National Living Wage (21 and over)", MIN_WAGE.nlw],
  ["National Minimum Wage, 18 to 20", MIN_WAGE.age18to20],
  ["National Minimum Wage, 16 to 17 and apprentices", MIN_WAGE.age16to17],
  ["National Living Wage from 1 April 2027", NLW_NEXT],
  ["Real Living Wage, UK (voluntary)", REAL_LIVING_WAGE.uk],
  ["London Living Wage (voluntary)", REAL_LIVING_WAGE.london],
];

export default function HourlyIndex() {
  const hub = hourlyHub();
  return (
    <>
      <JsonLd data={[faqSchema(hub.faqs)]} />
      <h1>Hourly Rate to Salary Table UK {TAX_YEAR.label}</h1>
      <Byline />
      <p className="lead">
        {hub.lead} This table converts every hourly rate to an annual salary based on 37.5 hours a week and 52 paid weeks.
        Click a rate for the full breakdown.
      </p>
      <div className="table-wrap">
        <table className="breakdown compact">
          <thead>
            <tr>
              <th scope="col">Hourly rate</th>
              <th scope="col">Yearly (gross)</th>
              <th scope="col">Monthly take-home</th>
            </tr>
          </thead>
          <tbody>
            {HOURLY_RATES.map((h) => {
              const a = h * 37.5 * 52;
              const r = calculate({ gross: a });
              return (
                <tr key={h}>
                  <th scope="row">
                    <Link href={hourlyPath(h)}>{rateLabel(h)} an hour</Link>
                  </th>
                  <td>{gbp(a, 0)}</td>
                  <td>{gbp(r.takeHome / 12)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p>
        Not on a 37.5-hour week? Use the <Link href="/hourly-to-salary">hourly wage calculator</Link> for your exact hours.
      </p>
      <div className="prose">
        <h2>How to work out an hourly rate from a salary (and back)</h2>
        <p>
          To turn an hourly rate into a yearly salary, multiply it by your hours a week and then by 52. To go the other way and
          work out an hourly rate from an annual salary, divide the salary by 52 and then by your weekly hours.
        </p>
        <ul>
          <li>
            <strong>Hourly to yearly:</strong> £15 × {HOURS} hours × {WEEKS} weeks = {gbp(15 * HOURS * WEEKS, 0)} a year.
          </li>
          <li>
            <strong>Yearly to hourly:</strong> £30,000 ÷ {WEEKS} ÷ {HOURS} = {gbp(30000 / WEEKS / HOURS)} an hour.
          </li>
        </ul>
        <p>
          These are gross figures, before tax. Paid holiday is already included, because a salary covers all 52 weeks. If you only
          get paid for the hours you work, check your holiday pay with the <Link href="/pro-rata-holiday-calculator">holiday calculator</Link>.
        </p>
        <h3>Common salaries as an hourly rate</h3>
        <table>
          <thead>
            <tr>
              <th>Salary</th>
              <th>Per hour (37.5-hour week)</th>
              <th>Per hour (40-hour week)</th>
              <th>Take-home per hour</th>
            </tr>
          </thead>
          <tbody>
            {SALARIES.map((s) => (
              <tr key={s}>
                <td>{nearestSalaryPage(s) === s && !NOINDEX_TEMPLATED.has(salaryPath(s)) ? <Link href={salaryPath(s)}>{gbp(s, 0)}</Link> : gbp(s, 0)}</td>
                <td>{gbp(s / WEEKS / HOURS)}</td>
                <td>{gbp(s / WEEKS / 40)}</td>
                <td>{gbp(calculate({ gross: s }).takeHome / WEEKS / HOURS)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <h2>Hourly wage rates to know in {TAX_YEAR.label}</h2>
        <p>
          The minimum wage rates are the law; the real Living Wage is a voluntary rate paid by accredited employers (announced{" "}
          {REAL_LIVING_WAGE.announced}).
        </p>
        <table>
          <thead>
            <tr>
              <th>Rate</th>
              <th>Per hour</th>
              <th>Full-time year</th>
            </tr>
          </thead>
          <tbody>
            {WAGE_RATES.map(([name, rate]) => (
              <tr key={name}>
                <td>{name}</td>
                <td>{HOURLY_RATES.includes(rate) ? <Link href={hourlyPath(rate)}>{rateLabel(rate)}</Link> : rateLabel(rate)}</td>
                <td>{gbp(rate * HOURS * WEEKS, 0)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="prose">
        <h2>Frequently asked questions</h2>
        <Faqs faqs={hub.faqs} />
      </div>
    </>
  );
}
