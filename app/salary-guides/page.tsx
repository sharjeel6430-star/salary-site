import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { AUTHOR, SITE_URL } from "@/lib/site";
import { TAX_YEAR } from "@/lib/tax";
import { LEGACY_JOB_GUIDES } from "@/lib/legacy";
import { LAST_REVIEWED, LAST_REVIEWED_ISO } from "@/lib/sources";

export const metadata: Metadata = {
  title: { absolute: `Job Salary Guides UK ${TAX_YEAR.label}: Pay After Tax` },
  description: "Job salary guides for accountants, dentists, pilots and more: typical pay, take-home pay after tax and how pay rises with experience.",
  alternates: { canonical: "/salary-guides" },
};

const NAME = (title: string) => title.replace(/ Salary UK.*$/, "");

export default function SalaryGuidesHub() {
  return (
    <div className="prose">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          url: `${SITE_URL}/salary-guides`,
          name: `Job salary guides UK ${TAX_YEAR.label}`,
          dateModified: LAST_REVIEWED_ISO,
          mainEntity: {
            "@type": "ItemList",
            itemListElement: LEGACY_JOB_GUIDES.map((g, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE_URL}/salary-guides/${g.slug}`, name: g.title })),
          },
        }}
      />
      <h1>Job salary guides UK {TAX_YEAR.label}</h1>
      <p className="byline">
        By <Link href={AUTHOR.path}>{AUTHOR.name}</Link> · Last reviewed <time dateTime={LAST_REVIEWED_ISO}>{LAST_REVIEWED}</time>
      </p>
      <p className="lead">
        Each job salary guide shows what the job typically pays in the UK, what that leaves after Income Tax and National
        Insurance in {TAX_YEAR.label}, and how pay changes as you gain experience. Pick a job to see its figures.
      </p>

      <h2>Job salary guides by profession</h2>
      <ul className="guide-list">
        {LEGACY_JOB_GUIDES.map((g) => (
          <li key={g.slug} className="card">
            <Link href={`/salary-guides/${g.slug}`}>
              <h3>{g.title}</h3>
              <p>{NAME(g.title)} pay, take-home pay after tax, and how pay rises with experience.</p>
            </Link>
          </li>
        ))}
      </ul>

      <h2>Pay scales and area guides</h2>
      <ul className="guide-list">
        <li className="card">
          <Link href="/teacher-pay-scales">
            <h3>Teacher Pay Scales {TAX_YEAR.label}</h3>
            <p>M1 to U3 in all four pay areas, with monthly take-home pay.</p>
          </Link>
        </li>
        <li className="card">
          <Link href="/nhs-pay-bands">
            <h3>NHS Pay Bands {TAX_YEAR.label}</h3>
            <p>Agenda for Change bands 2 to 9, with take-home pay after NHS pension.</p>
          </Link>
        </li>
        <li className="card">
          <Link href="/average-salary-london">
            <h3>Average Salary in London</h3>
            <p>The London median salary and what it leaves after tax.</p>
          </Link>
        </li>
      </ul>

      <h2>Work out your own take-home pay</h2>
      <p>
        A job salary guide shows a typical figure. For your exact pay, put your salary into the{" "}
        <Link href="/">take home pay calculator</Link>, or browse every <Link href="/guides">tax and salary guide</Link>. All
        figures are checked against HMRC and GOV.UK, as set out in our <Link href="/editorial-policy">editorial policy</Link>.
        These job salary guides are updated each April.
      </p>
    </div>
  );
}
