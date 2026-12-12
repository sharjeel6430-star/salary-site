import type { Metadata } from "next";
import { Byline } from "@/components/Byline";
import Link from "next/link";
import { JsonLd, Faqs, faqSchema, breadcrumbSchema } from "@/components/JsonLd";
import { calculate, gbp, TAX_YEAR } from "@/lib/tax";
import { SITE_URL } from "@/lib/site";
import { shortTitle } from "@/lib/titleOverrides";
import { ASHE_YEAR, LONDON_MEDIAN, LONDON_PAYE_MONTHLY, REGIONAL_MEDIANS, UK_MEDIAN } from "@/lib/regionalPay";
import { CITIES, COL_RENTS_MONTH } from "@/lib/costOfLiving";

// v29 (12 Dec 2026): "average salary in london", "average earnings london". Figures: lib/regionalPay.ts.
export const metadata: Metadata = {
  title: shortTitle("/average-salary-london"),
  description:
    "Average salary in London in 2026: median full-time pay is £53,132, about £3,448 a month after tax. How London pay compares with the rest of the UK.",
  alternates: { canonical: "/average-salary-london" },
};

export default function AverageSalaryLondon() {
  const r = calculate({ gross: LONDON_MEDIAN });
  const uk = calculate({ gross: UK_MEDIAN });
  const gap = LONDON_MEDIAN - UK_MEDIAN;
  const gapPct = Math.round((gap / UK_MEDIAN) * 100);
  const higherFrom = TAX_YEAR.personalAllowance + TAX_YEAR.bands.ruk[0].upTo; // £50,270
  const rent = CITIES.find((c) => c.slug === "london")!.rentOneBed;
  const rentShare = Math.round((rent / (r.takeHome / 12)) * 100);
  const faqs = [
    {
      q: "What is the average salary in London in 2026?",
      a: `The median full-time salary for jobs in London was ${gbp(LONDON_MEDIAN, 0)} in ${ASHE_YEAR}, according to the ONS Annual Survey of Hours and Earnings. That is ${gbp(gap, 0)} (${gapPct}%) more than the UK median of ${gbp(UK_MEDIAN, 0)}.`,
    },
    {
      q: "How much is the average London salary after tax?",
      a: `On ${gbp(LONDON_MEDIAN, 0)} you take home about ${gbp(r.takeHome, 0)} a year, or ${gbp(r.takeHome / 12)} a month, after Income Tax and National Insurance in ${TAX_YEAR.label}, with no student loan or pension.`,
    },
    {
      q: "Is the average London salary a higher-rate tax band?",
      a: `Yes, just. ${gbp(LONDON_MEDIAN, 0)} is ${gbp(LONDON_MEDIAN - higherFrom, 0)} above the ${gbp(higherFrom, 0)} higher-rate threshold, so the top slice of the typical full-time London salary is taxed at 40%.`,
    },
    {
      q: "What is a good salary in London?",
      a: `Earning above the London median of ${gbp(LONDON_MEDIAN, 0)} puts you in the top half of full-time workers in London. Whether it is comfortable depends mostly on rent: the average one-bedroom rent in London was ${gbp(rent, 0)} a month in ${COL_RENTS_MONTH}.`,
    },
    {
      q: "Why is the average London salary higher than the rest of the UK?",
      a: "London has more jobs in high-paying sectors such as finance, law, tech and head-office roles, and employers pay more to offset higher housing and travel costs.",
    },
  ];

  return (
    <>
      <JsonLd
        data={[
          faqSchema(faqs),
          breadcrumbSchema([
            { name: "Home", url: SITE_URL },
            { name: "Average salary in London", url: `${SITE_URL}/average-salary-london` },
          ]),
        ]}
      />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> › Average salary in London
      </nav>
      <h1>Average Salary in London 2026: Pay and Take-Home Pay</h1>
      <Byline />
      <p className="lead">
        The average (median) salary in London is <strong>{gbp(LONDON_MEDIAN, 0)}</strong> for full-time employees, according
        to ONS figures for {ASHE_YEAR}. After tax and National Insurance that is about{" "}
        <strong>{gbp(r.takeHome / 12)} a month</strong>, and it is {gapPct}% more than the UK median of {gbp(UK_MEDIAN, 0)}.
      </p>

      <div className="prose">
        <h2>Average salary in London vs the rest of the UK</h2>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Area (place of work)</th>
                <th>Median full-time pay</th>
                <th>Monthly take-home</th>
              </tr>
            </thead>
            <tbody>
              {REGIONAL_MEDIANS.map((m) => (
                <tr key={m.area}>
                  <td>{m.area === "London" ? <strong>London</strong> : m.area}</td>
                  <td>{gbp(m.median, 0)}</td>
                  <td>{gbp(calculate({ gross: m.median, region: m.region }).takeHome / 12)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="muted">
          ONS Annual Survey of Hours and Earnings, {ASHE_YEAR}: median gross annual pay for full-time employees in the same
          job for at least a year. Take-home uses {TAX_YEAR.label} rates, with Scottish Income Tax for Scotland, and no
          student loan or pension.
        </p>

        <h2>What the London median salary leaves after tax</h2>
        <table>
          <thead>
            <tr>
              <th></th>
              <th>London median</th>
              <th>UK median</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Gross salary</td>
              <td>{gbp(LONDON_MEDIAN, 0)}</td>
              <td>{gbp(UK_MEDIAN, 0)}</td>
            </tr>
            <tr>
              <td>Income Tax</td>
              <td>{gbp(r.incomeTax, 0)}</td>
              <td>{gbp(uk.incomeTax, 0)}</td>
            </tr>
            <tr>
              <td>National Insurance</td>
              <td>{gbp(r.nationalInsurance, 0)}</td>
              <td>{gbp(uk.nationalInsurance, 0)}</td>
            </tr>
            <tr>
              <td>Take-home a year</td>
              <td>{gbp(r.takeHome, 0)}</td>
              <td>{gbp(uk.takeHome, 0)}</td>
            </tr>
            <tr>
              <td>Take-home a month</td>
              <td>{gbp(r.takeHome / 12)}</td>
              <td>{gbp(uk.takeHome / 12)}</td>
            </tr>
          </tbody>
        </table>
        <p>
          The typical London salary is {gbp(LONDON_MEDIAN - higherFrom, 0)} over the {gbp(higherFrom, 0)} higher-rate
          threshold, so its top slice is taxed at 40% plus 2% National Insurance. The {gbp(gap, 0)} gross gap with the UK
          median shrinks to {gbp(r.takeHome - uk.takeHome, 0)} after tax. See the full breakdown for a{" "}
          <Link href="/salary/53500-after-tax">£53,500 salary after tax</Link>.
        </p>

        <h2>Monthly pay in London from payroll data</h2>
        <p>
          HMRC payroll data gives a more recent view. Median monthly pay for all employees in London, including part-time
          workers, was {gbp(LONDON_PAYE_MONTHLY.amount, 0)} in {LONDON_PAYE_MONTHLY.month}, up{" "}
          {LONDON_PAYE_MONTHLY.growth}% on a year earlier. That figure is lower than the full-time median because it includes
          part-time jobs.
        </p>

        <h2>Is the average London salary enough to live on?</h2>
        <p>
          The average one-bedroom rent in London was {gbp(rent, 0)} a month in {COL_RENTS_MONTH}. That is about {rentShare}%
          of the median full-time take-home pay, before bills, council tax and travel. Our{" "}
          <Link href="/salary-needed-to-live-uk-cities">salary needed to live in UK cities</Link> page works out the full
          monthly budget for London and nine other cities.
        </p>

        <h2>Frequently asked questions</h2>
        <Faqs faqs={faqs} />

        <p>
          The average salary in London is a median, so half of full-time employees in London earn less than{" "}
          {gbp(LONDON_MEDIAN, 0)}. To see your own take-home pay, use the <Link href="/">salary calculator</Link>, or compare
          a London job offer with one elsewhere using <Link href="/compare-salaries">compare salaries</Link>.
        </p>
      </div>
    </>
  );
}
