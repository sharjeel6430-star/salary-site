import { TAX_YEAR, TAX_YEAR_2025, gbp } from "@/lib/tax";
import { incomeTaxRows, nationalInsuranceRows, studentLoanRows, RateRow } from "@/lib/rateTables";

function Table({ caption, first, rows }: { caption: string; first: string; rows: RateRow[] }) {
  return (
    <div className="table-scroll">
      <table>
        <caption className="visually-hidden">{caption}</caption>
        <thead>
          <tr>
            <th scope="col">{first}</th>
            <th scope="col">Rate</th>
            <th scope="col">{TAX_YEAR.label}</th>
            <th scope="col">{TAX_YEAR_2025.label}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label}>
              <th scope="row">{r.label}</th>
              <td>{r.rate}</td>
              <td>{r.current}</td>
              <td>{r.previous}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Rate tables for the homepage: Income Tax for England, Wales and Northern Ireland, Income Tax for Scotland,
// National Insurance and student loans. All rows come from the same config the calculator uses.
export default function RateTables() {
  return (
    <>
      <h2>UK tax rates and thresholds {TAX_YEAR.label}</h2>
      <p>
        Rates and bands for {TAX_YEAR.label}, with {TAX_YEAR_2025.label} alongside. Income Tax bands are shown as
        total income, including the {gbp(TAX_YEAR.personalAllowance, 0)} Personal Allowance. The Personal Allowance falls by
        £1 for every £2 of income over {gbp(TAX_YEAR.taperThreshold, 0)} and is gone at{" "}
        {gbp(TAX_YEAR.taperThreshold + 2 * TAX_YEAR.personalAllowance, 0)}.
      </p>

      <h3>Income Tax: England, Wales and Northern Ireland</h3>
      <Table caption="Income Tax bands for England, Wales and Northern Ireland" first="Band" rows={incomeTaxRows("ruk")} />

      <h3>Income Tax: Scotland</h3>
      <Table caption="Scottish Income Tax bands" first="Band" rows={incomeTaxRows("scotland")} />

      <h3>National Insurance</h3>
      <Table caption="Employee and employer National Insurance" first="Who and what" rows={nationalInsuranceRows()} />
      <p className="muted">Employee rates apply to annual earnings; the employer rate is on pay above the secondary threshold.</p>

      <h3>Student loan thresholds</h3>
      <Table caption="Student loan repayment thresholds" first="Plan" rows={studentLoanRows()} />
      <p className="muted">Repayments are the rate shown on income above the threshold.</p>
    </>
  );
}
