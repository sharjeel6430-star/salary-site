// Worked example, edge case and "checked" line for pages with hand-written copy (lib/pageCopy.ts).
import Link from "next/link";
import { TAX_YEAR } from "@/lib/tax";
import { COPY_CHECKED, COPY_SOURCE, type PageCopy } from "@/lib/pageCopy";

export function PageCopySection({ copy, subject, auto = false }: { copy: Pick<PageCopy, "example" | "edge" | "link">; subject: string; auto?: boolean }) {
  return (
    <section className="page-copy prose">
      <h2>A worked example at {subject}</h2>
      <p>{copy.example}</p>
      <h2>Watch out for this at {subject}</h2>
      <p>{copy.edge}</p>
      <p className="muted checked-line">
        {auto ? `Worked out from the ${TAX_YEAR.label} HMRC rates.` : COPY_CHECKED} Source: <a href={COPY_SOURCE.href} rel="noopener">{COPY_SOURCE.label}</a>.{" "}
        <Link href={copy.link.href}>{copy.link.label} →</Link>
      </p>
      <p className="muted">
        See every band and rate in <Link href="/guides/uk-tax-bands-2026-27">UK tax brackets 2026/27</Link>, or check the code
        on your payslip with <Link href="/guides/tax-code-1257l">tax code 1257L explained</Link>.
      </p>
    </section>
  );
}
