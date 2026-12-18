import type { Metadata } from "next";
import { Byline } from "@/components/Byline";
import Link from "next/link";
import { grossForTakeHome, MONTHLY_TARGETS, monthlyPath } from "@/lib/reverse";
import { gbp, TAX_YEAR } from "@/lib/tax";
import { shortTitle } from "@/lib/titleOverrides";
import { takeHomeHub } from "@/lib/hubFaqs";
import { JsonLd, Faqs, faqSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: shortTitle("/take-home"),
  description: `How much salary you need for each monthly take-home amount in the UK, from £1,500 to £10,000 a month (${TAX_YEAR.label}).`,
  alternates: { canonical: "/take-home" },
};

export default function TakeHomeIndex() {
  const hub = takeHomeHub();
  return (
    <div className="prose">
      <JsonLd data={[faqSchema(hub.faqs)]} />
      <h1>Monthly take-home pay: salary needed</h1>
      <Byline />
      <p className="lead">
        {hub.lead} Pick the amount you want to take home each month to see the salary you need.
      </p>
      <ul className="link-grid">
        {MONTHLY_TARGETS.map((m) => (
          <li key={m}>
            <Link href={monthlyPath(m)}>
              {gbp(m, 0)} a month → {gbp(grossForTakeHome(m * 12), 0)}
            </Link>
          </li>
        ))}
      </ul>
      <p>
        Your target isn&apos;t listed? Enter any monthly amount in the{" "}
        <Link href="/net-to-gross-salary-calculator">net to gross salary calculator</Link>.
      </p>
      <h2>How the salary you need is worked out</h2>
      <p>
        We start from the yearly take-home you want (the monthly amount × 12) and find the gross salary that leaves exactly that
        after Income Tax and employee National Insurance in {TAX_YEAR.label}, on the standard 1257L tax code with no pension or
        student loan. Because tax rises in steps, the salary you need grows faster than the take-home: above £50,270 every extra
        £1 of take-home needs about £1.72 of salary, and between £100,000 and £125,140 about £2.63, because the Personal Allowance is withdrawn there. For the other direction, from
        salary to take-home, see the <Link href="/salary">salary after tax table</Link>.
      </p>
      <h2>Frequently asked questions</h2>
      <Faqs faqs={hub.faqs} />
    </div>
  );
}
