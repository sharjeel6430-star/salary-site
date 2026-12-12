import Link from "next/link";
import { gbp } from "@/lib/tax";
import type { SalaryContext } from "@/lib/salaryContext";

/** "Where £X sits in the tax system": worked out from the salary, so neighbouring pages read differently (v23). */
export function SalaryContextSection({ ctx, subject }: { ctx: SalaryContext; subject: string }) {
  return (
    <section className="salary-context">
      <h2>Where {subject} sits in the UK tax system</h2>
      {ctx.paragraphs.map((t) => (
        <p key={t.slice(0, 40)}>{t}</p>
      ))}
      <p className="muted">
        See every band and rate in <Link href="/guides/uk-tax-bands-2026-27">UK tax brackets 2026/27</Link>, or check the code
        on your payslip with <Link href="/guides/tax-code-1257l">tax code 1257L explained</Link>.
      </p>
      <h3>What a pay rise on {subject} is worth after tax</h3>
      <table>
        <thead>
          <tr>
            <th>Pay rise</th>
            <th>New salary</th>
            <th>Extra take-home a year</th>
            <th>Extra a month</th>
          </tr>
        </thead>
        <tbody>
          {ctx.raises.map((r) => (
            <tr key={r.label}>
              <td>{r.label}</td>
              <td>{gbp(r.newSalary, 0)}</td>
              <td>{gbp(r.extraYear, 0)}</td>
              <td>{gbp(r.extraMonth)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
