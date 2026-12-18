import { NOINDEX_TEMPLATED } from "@/lib/seoTiers";
import type { Metadata } from "next";
import { Byline } from "@/components/Byline";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breakdown } from "@/components/Breakdown";
import { JsonLd, Faqs, faqSchema, breadcrumbSchema } from "@/components/JsonLd";
import { HOURLY_RATES, hourlySlug, parseHourlySlug, hourlyPath } from "@/lib/hourly";
import { rateLabel } from "@/lib/hourlyFaqs";
import { MIN_WAGE, SITE_URL, salaryPath, nearestSalaryPage } from "@/lib/site";
import { calculate, gbp, TAX_YEAR } from "@/lib/tax";
import { hourlyMeta } from "@/lib/metaOverrides";
import { getHourlyInsight } from "@/lib/hourlyInsights";
import { minimumWageAnswer, payRiseAnswer } from "@/lib/hourlyFaqs";
import { getHourlyCopy } from "@/lib/pageCopy";
import { PageCopySection } from "@/components/PageCopySection";
import { salaryContext } from "@/lib/salaryContext";
import { SalaryContextSection } from "@/components/SalaryContextSection";
import { HOURS, WEEKS, chartAlt, chartPath, comparisons, medianSentence, overtime, periods, rateNote } from "@/lib/hourlyExtras";

type Params = { slug: string };
export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return HOURLY_RATES.map((r) => ({ slug: hourlySlug(r) }));
}


export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const rate = parseHourlySlug((await params).slug);
  if (!rate) return {};
  const annual = rate * 37.5 * 52;
  const r = calculate({ gross: annual });
  const meta = hourlyMeta(rate);
  const title = meta?.title ?? `${rateLabel(rate)} an Hour is How Much a Year? (UK ${TAX_YEAR.label})`;
  return {
    title: { absolute: title },
    description:
      meta?.description ??
      `${rateLabel(rate)} an hour is ${gbp(annual, 0)} a year on a 37.5-hour week, or ${gbp(r.takeHome / 12)} a month after tax and National Insurance in ${TAX_YEAR.label}.`,
    alternates: { canonical: hourlyPath(rate) },
    robots: NOINDEX_TEMPLATED.has(hourlyPath(rate)) ? { index: false, follow: true } : undefined,
  };
}

export default async function HourlyRatePage({ params }: { params: Promise<Params> }) {
  const rate = parseHourlySlug((await params).slug);
  if (!rate) notFound();
  const annual = rate * 37.5 * 52;
  const r = calculate({ gross: annual, hoursPerWeek: 37.5 });
  const note = rateNote(rate);
  const r0 = rateLabel(rate);
  const slug = hourlySlug(rate);
  const hoursTable = [16, 20, 25, 30, 35, 37.5, 40];
  const idx = HOURLY_RATES.indexOf(rate);
  const prev = idx > 0 ? HOURLY_RATES[idx - 1] : undefined;
  const next = idx >= 0 && idx < HOURLY_RATES.length - 1 ? HOURLY_RATES[idx + 1] : undefined;

  const faqs = [
    {
      q: `${rateLabel(rate)} an hour is how much a year?`,
      a: `Working 37.5 hours a week for 52 weeks, ${rateLabel(rate)} an hour is ${gbp(annual, 0)} a year before tax. After Income Tax and National Insurance you take home ${gbp(r.takeHome)} a year.`,
    },
    {
      q: `${rateLabel(rate)} an hour is how much a month after tax?`,
      a: `On a full-time 37.5-hour week, you would take home about ${gbp(r.takeHome / 12)} a month after tax and NI (${gbp(annual / 12)} gross).`,
    },
    {
      q: `${rateLabel(rate)} an hour is how much a week?`,
      a: `${gbp(rate * 37.5)} a week before tax for 37.5 hours, or ${gbp(r.takeHome / 52)} after tax.`,
    },
  ];

  // The 20 most visited hourly rates have a hand-written section and two extra FAQs, worked out here.
  const insight = getHourlyInsight(rate);
  // Pages with hand-written copy (lib/pageCopy.ts) show only their own questions.
  const copy = getHourlyCopy(rate);
  faqs.push(
    {
      q: `How do I work out ${rateLabel(rate)} an hour as a yearly salary?`,
      a: `Multiply the hourly rate by your weekly hours, then by 52: ${rateLabel(rate)} × ${HOURS} × ${WEEKS} = ${gbp(annual, 0)} a year. For part-time hours, use your own weekly hours instead of ${HOURS}.`,
    },
    {
      q: `How much is ${rateLabel(rate)} an hour part-time?`,
      a: `On 20 hours a week, ${rateLabel(rate)} an hour is ${gbp(rate * 20 * WEEKS, 0)} a year before tax, or ${gbp(calculate({ gross: rate * 20 * WEEKS }).takeHome / 12)} a month after tax. On 30 hours it is ${gbp(rate * 30 * WEEKS, 0)} a year.`,
    }
  );
  if (copy) faqs.splice(0, faqs.length, ...copy.faqs);
  else if (insight) {
    faqs.push(
      { q: `Is ${rateLabel(rate)} an hour above the minimum wage?`, a: minimumWageAnswer(rate) },
      { q: `How much does a £1 an hour pay rise add at ${rateLabel(rate)} an hour?`, a: payRiseAnswer(rate) }
    );
  }

  return (
    <>
      <JsonLd
        data={[
          faqSchema(faqs),
          breadcrumbSchema([
            { name: "Home", url: SITE_URL },
            { name: "Hourly rates", url: `${SITE_URL}/hourly` },
            { name: `${rateLabel(rate)} an hour`, url: `${SITE_URL}${hourlyPath(rate)}` },
          ]),
        ]}
      />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> › <Link href="/hourly">Hourly rates</Link> › {r0} an hour
      </nav>
      <h1>{r0} an Hour is How Much a Year?</h1>
      <Byline />
      <p className="lead">
        {r0} an hour is <strong>{gbp(annual, 0)} a year</strong> before tax for a 37.5-hour week, or{" "}
        <strong>{gbp(r.takeHome / 12)} a month</strong> ({gbp(r.takeHome, 0)} a year) after Income Tax and National Insurance in{" "}
        {TAX_YEAR.label}.
        {note ? ` ${note}` : ""}
      </p>
      <div className="card">
        <Breakdown r={r} />
        <p className="note">
          37.5 hours a week, 52 paid weeks, England, Wales and Northern Ireland.
        </p>
      </div>
      <figure className="pay-chart">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={chartPath(slug)} alt={chartAlt(rate)} width={800} height={250} loading="lazy" />
        <figcaption>Where a full-time year&apos;s pay goes at this rate.</figcaption>
      </figure>
      {copy && <PageCopySection copy={copy} subject={`${gbp(rate)} an hour`} />}
      <div className="prose">
        <h2>{r0} an hour after tax: yearly, monthly, weekly and daily</h2>
        <p>
          Full-time figures for a {HOURS}-hour week and {WEEKS} paid weeks, on the standard 1257L tax code with no pension or student
          loan. Scotland has its own Income Tax bands, so take-home pay there is a little different.
        </p>
        <table>
          <thead>
            <tr>
              <th>Period</th>
              <th>Gross pay</th>
              <th>Take-home (England, Wales, NI)</th>
              <th>Take-home (Scotland)</th>
            </tr>
          </thead>
          <tbody>
            {periods(rate).map((row) => (
              <tr key={row.period}>
                <td>{row.period}</td>
                <td>{gbp(row.gross)}</td>
                <td>{gbp(row.takeHome)}</td>
                <td>{gbp(row.scotland)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <h2>Pay by hours worked</h2>
        <p>Part-time or longer weeks: the yearly salary and monthly take-home at this rate for different weekly hours.</p>
        <table>
          <thead>
            <tr>
              <th>Hours per week</th>
              <th>Yearly (gross)</th>
              <th>Monthly take-home</th>
            </tr>
          </thead>
          <tbody>
            {hoursTable.map((h) => {
              const a = rate * h * 52;
              const t = calculate({ gross: a });
              return (
                <tr key={h}>
                  <td>{h}</td>
                  <td>{gbp(a, 0)}</td>
                  <td>{gbp(t.takeHome / 12)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p>
          Work different hours or overtime? Enter your exact hours in the{" "}
          <Link href="/hourly-to-salary">hourly to salary calculator</Link>.
        </p>
        <h2>Overtime pay</h2>
        <p>
          Many employers pay overtime at a higher rate. Here is what each common rate works out at, and what five extra hours a week
          would add to your take-home pay each month after tax and National Insurance.
        </p>
        <table>
          <thead>
            <tr>
              <th>Overtime rate</th>
              <th>Per hour</th>
              <th>5 extra hours a week adds (per month, after tax)</th>
            </tr>
          </thead>
          <tbody>
            {overtime(rate).map((o) => (
              <tr key={o.label}>
                <td>{o.label}</td>
                <td>{gbp(o.rate)}</td>
                <td>{gbp(o.extraMonth)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <h2>How it compares with the minimum wage and the real Living Wage</h2>
        <p>
          {medianSentence(rate)} The table shows the gap to each benchmark per hour and over a full-time year. Check the legal
          minimum for your age with the <Link href="/minimum-wage-calculator">minimum wage calculator</Link>.
        </p>
        <table>
          <thead>
            <tr>
              <th>Benchmark</th>
              <th>Per hour</th>
              <th>Difference per hour</th>
              <th>Difference per year</th>
            </tr>
          </thead>
          <tbody>
            {comparisons(rate).map((c) => (
              <tr key={c.name}>
                <td>{c.name}</td>
                <td>{gbp(c.rate)}</td>
                <td>{Math.abs(c.diffHour) < 0.005 ? "Same rate" : `${c.diffHour > 0 ? "+" : "–"}${gbp(Math.abs(c.diffHour))}`}</td>
                <td>{Math.abs(c.diffHour) < 0.005 ? "–" : `${c.diffYear > 0 ? "+" : "–"}${gbp(Math.abs(c.diffYear), 0)}`}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <SalaryContextSection ctx={salaryContext(Math.round(annual))} subject={`a ${gbp(annual, 0)} salary`} />

        {insight && (
          <section className="salary-insight">
            <h2>{insight.heading}</h2>
            <p>{insight.text}</p>
            {insight.links.length > 0 && (
              <p className="muted">
                See also:{" "}
                {insight.links.map((l, i) => (
                  <span key={l.href}>
                    {i > 0 && " · "}
                    <Link href={l.href}>{l.label}</Link>
                  </span>
                ))}
              </p>
            )}
          </section>
        )}
        {nearestSalaryPage(annual) && (
          <p>
            <Link href={salaryPath(nearestSalaryPage(annual)!)}>
              See the full {gbp(nearestSalaryPage(annual)!, 0)} after tax breakdown →
            </Link>
          </p>
        )}
        <h2>Frequently asked questions</h2>
        <Faqs faqs={faqs} />
      </div>
      <nav className="prevnext" aria-label="Other hourly rates">
        {prev ? <Link href={hourlyPath(prev)}>← {gbp(prev)} an hour</Link> : <span />}
        {next ? <Link href={hourlyPath(next)}>{gbp(next)} an hour →</Link> : <span />}
      </nav>
    </>
  );
}
