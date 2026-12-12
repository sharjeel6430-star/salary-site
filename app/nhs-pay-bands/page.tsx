import type { Metadata } from "next";
import { Byline } from "@/components/Byline";
import Link from "next/link";
import { NHS_BANDS, NHS_PENSION_TIERS } from "@/lib/nhs";
import { nhsTakeHome } from "@/lib/nhsTakeHome";
import { gbp, TAX_YEAR } from "@/lib/tax";
import { shortTitle } from "@/lib/titleOverrides";
import { JsonLd, Faqs, faqSchema, breadcrumbSchema } from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: shortTitle("/nhs-pay-bands"),
  description:
    "NHS pay bands 2026/27: every Agenda for Change band from Band 2 to Band 9, with salary, monthly take-home pay after tax, NI and NHS pension.",
  alternates: { canonical: "/nhs-pay-bands" },
};

// v23 (12 Dec 2026): the hub was a single table (353 words). Every figure below is worked out from lib/nhs.ts.
const first = (b: (typeof NHS_BANDS)[number]) => b.points[0].salary;
const last = (b: (typeof NHS_BANDS)[number]) => b.points[b.points.length - 1].salary;
const band = (slug: string) => NHS_BANDS.find((b) => b.slug === slug)!;

export default function NhsBandsPage() {
  const lowest = NHS_BANDS[0];
  const highest = NHS_BANDS[NHS_BANDS.length - 1];
  const b5 = band("band-5");
  const b6 = band("band-6");
  const b7 = band("band-7");
  const b5Entry = nhsTakeHome(first(b5));
  const b6Top = last(b6);
  const b7Entry = first(b7);

  const faqs = [
    {
      q: "How many NHS pay bands are there?",
      a: `Agenda for Change has nine pay bands. Band 1 is closed to new entrants, so in ${TAX_YEAR.label} pay starts at ${gbp(first(lowest), 0)} in ${lowest.name} and rises to ${gbp(last(highest), 0)} at the top of ${highest.name}. Bands 8 and 9 are split into 8a, 8b, 8c and 8d.`,
    },
    {
      q: `What is the Band 5 salary in ${TAX_YEAR.label}?`,
      a: `${b5.name} starts at ${gbp(first(b5), 0)} and rises to ${gbp(last(b5), 0)} at the top pay point. A newly qualified nurse on the entry point takes home about ${gbp(b5Entry.takeHome / 12)} a month after tax, National Insurance and a ${(b5Entry.rate * 100).toFixed(1)}% NHS pension contribution.`,
    },
    {
      q: "How much more is Band 7 than Band 6?",
      a: `The ${b7.name} entry point (${gbp(b7Entry, 0)}) is ${gbp(b7Entry - b6Top, 0)} more than the top of ${b6.name} (${gbp(b6Top, 0)}). After tax, NI and pension the monthly difference is about ${gbp((nhsTakeHome(b7Entry).takeHome - nhsTakeHome(b6Top).takeHome) / 12)}.`,
    },
    {
      q: "Do NHS pay bands include doctors?",
      a: "No. Agenda for Change covers nurses, midwives, allied health professionals, healthcare scientists, admin and estates staff. Doctors and dentists have their own pay scales, and very senior managers are paid separately.",
    },
    {
      q: "Are NHS pay bands the same in Scotland and Wales?",
      a: "Scotland and Wales agree their own Agenda for Change pay rises, so their scales can differ from England's. The figures on this page are the England scales; tax for Scottish taxpayers is also different.",
    },
  ];

  return (
    <>
      <JsonLd
        data={[
          faqSchema(faqs),
          breadcrumbSchema([
            { name: "Home", url: SITE_URL },
            { name: "NHS pay bands", url: `${SITE_URL}/nhs-pay-bands` },
          ]),
        ]}
      />
      <h1>NHS Pay Bands 2026/27</h1>
      <Byline />
      <p className="lead">
        NHS pay bands for {TAX_YEAR.label} run from <strong>{gbp(first(lowest), 0)}</strong> in {lowest.name} to{" "}
        <strong>{gbp(last(highest), 0)}</strong> at the top of {highest.name}. These are the Agenda for Change salaries
        for England from 1 April 2026, with take-home pay after Income Tax, National Insurance and NHS pension
        contributions.
      </p>

      <div className="prose">
        <h2>NHS pay bands at a glance</h2>
        <table>
          <thead>
            <tr>
              <th scope="col">Band</th>
              <th scope="col">Salary range</th>
              <th scope="col">Monthly take-home</th>
              <th scope="col">Typical roles</th>
            </tr>
          </thead>
          <tbody>
            {NHS_BANDS.map((b) => (
              <tr key={b.slug}>
                <th scope="row">
                  <Link href={`/nhs-pay-bands/${b.slug}`}>{b.name}</Link>
                </th>
                <td>
                  {b.points.length > 1 ? `${gbp(first(b), 0)} – ${gbp(last(b), 0)}` : gbp(first(b), 0)}
                </td>
                <td>
                  {b.points.length > 1
                    ? `${gbp(nhsTakeHome(first(b)).takeHome / 12, 0)} – ${gbp(nhsTakeHome(last(b)).takeHome / 12, 0)}`
                    : gbp(nhsTakeHome(first(b)).takeHome / 12, 0)}
                </td>
                <td>{b.roles}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Every NHS pay point with take-home pay</h2>
      <div className="table-wrap">
        <table className="breakdown compact">
          <thead>
            <tr>
              <th scope="col">Band</th>
              <th scope="col">Pay point</th>
              <th scope="col">Annual salary</th>
              <th scope="col">Monthly take-home</th>
              <th scope="col">Hourly (gross)</th>
            </tr>
          </thead>
          <tbody>
            {NHS_BANDS.flatMap((b) =>
              b.points.map((p, i) => {
                const r = nhsTakeHome(p.salary);
                return (
                  <tr key={`${b.slug}-${p.label}`}>
                    <th scope="row">{i === 0 ? <Link href={`/nhs-pay-bands/${b.slug}`}>{b.name}</Link> : ""}</th>
                    <td>{p.label}</td>
                    <td>{gbp(p.salary, 0)}</td>
                    <td>{gbp(r.takeHome / 12)}</td>
                    <td>{gbp(p.salary / 52 / 37.5)}</td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <div className="prose">
        <p className="note">
          Full-time (37.5 hours), England, Wales or Northern Ireland tax, NHS pension at the tier rate for each salary, no
          student loan. Band 1 is closed to new entrants. Source: NHS Employers pay scales for 2026/27.
        </p>

        <h2>How Agenda for Change pay bands work</h2>
        <p>
          Agenda for Change is the national pay system for most NHS staff. Each job is placed in a band through job
          evaluation, which scores the knowledge, responsibility and skills the role needs. Within a band you start on the
          entry pay point and move up to the intermediate and top points with service, as long as you meet the expected
          standards at your pay step review.
        </p>
        <p>
          Most new registered nurses, paramedics and allied health professionals start in {b5.name} on{" "}
          {gbp(first(b5), 0)}. Specialist and senior clinical roles sit in {b6.name} ({gbp(first(b6), 0)} to{" "}
          {gbp(last(b6), 0)}) and {b7.name} ({gbp(first(b7), 0)} to {gbp(last(b7), 0)}). Bands 8a to 9 cover service
          leads, consultant practitioners and directors.
        </p>

        <h2>NHS pension contributions by salary</h2>
        <p>
          NHS Pension Scheme members pay a contribution rate set by their pensionable pay. The whole salary is charged at
          the tier rate, and contributions are taken before Income Tax, so they also cut your tax bill.
        </p>
        <table>
          <thead>
            <tr>
              <th scope="col">Pensionable pay</th>
              <th scope="col">Member contribution</th>
            </tr>
          </thead>
          <tbody>
            {NHS_PENSION_TIERS.map((t, i) => {
              const from = i === 0 ? 0 : NHS_PENSION_TIERS[i - 1].upTo + 0.01;
              return (
                <tr key={t.rate}>
                  <td>
                    {i === 0
                      ? `Up to ${gbp(t.upTo, 0)}`
                      : t.upTo === Infinity
                        ? `${gbp(from, 2)} and above`
                        : `${gbp(from, 2)} to ${gbp(t.upTo, 0)}`}
                  </td>
                  <td>{(t.rate * 100).toFixed(1)}%</td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <h2>NHS pay in Scotland, Wales and Northern Ireland</h2>
        <p>
          Scotland, Wales and Northern Ireland agree their own Agenda for Change pay awards, so their scales and start
          dates can differ from England&apos;s. Scottish taxpayers also pay Scottish Income Tax, with six bands from 19% to
          48%, so the same salary gives a different take-home. Use the <Link href="/nhs-take-home-pay-calculator">NHS take home pay calculator</Link>{" "}
          and pick Scotland to see the difference.
        </p>

        <h2>Frequently asked questions</h2>
        <Faqs faqs={faqs} />

        <p>
          These NHS pay bands show the full-time salary for each pay point. If you work part-time, your pay is pro rata to
          your hours: see the part-time tables on each band page, or the{" "}
          <Link href="/pro-rata-salary-calculator">pro rata salary calculator</Link>. Doctors are paid on separate scales:{" "}
          <Link href="/doctor-take-home-pay-calculator">doctor take home pay calculator</Link>.
        </p>
      </div>
    </>
  );
}
