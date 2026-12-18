import { test } from "node:test";
import assert from "node:assert/strict";
import { calculate } from "../lib/tax.ts";
import { VIEWS, viewDivisor, viewFigures, chartTop, niceTicks, compactGbp, chartSeries } from "../lib/panel.ts";

const close = (a: number, b: number, eps = 0.01) => assert.ok(Math.abs(a - b) < eps, `${a} != ${b}`);

test("period divisors match the breakdown table", () => {
  assert.equal(viewDivisor("year", 37.5), 1);
  assert.equal(viewDivisor("month", 37.5), 12);
  assert.equal(viewDivisor("week", 37.5), 52);
  assert.equal(viewDivisor("day", 37.5), 260);
  close(viewDivisor("hour", 40), 2080);
  close(viewDivisor("hour", 0), 52 * 37.5);
  assert.deepEqual(VIEWS.map((v) => v.key), ["year", "month", "week", "day", "hour"]);
});

test("view figures: £35,000 monthly", () => {
  const r = calculate({ gross: 35000 });
  const f = viewFigures(r, "month");
  close(f.gross, 2916.67);
  close(f.takeHome, 2393.3);
  close(f.deductions, f.gross - f.takeHome);
  close(f.incomeTax, 373.83);
  close(f.nationalInsurance, 149.53);
});

test("view figures add up in every period, with pension and student loan", () => {
  const r = calculate({ gross: 52000, pensionPercent: 5, pensionType: "sacrifice", studentPlan: "plan2", postgraduate: true, hoursPerWeek: 40 });
  for (const v of VIEWS) {
    const f = viewFigures(r, v.key);
    close(f.gross - f.pension - f.incomeTax - f.nationalInsurance - f.loans, f.takeHome, 0.02);
    close(f.deductions, f.gross - f.takeHome, 0.02);
  }
});

test("hourly view uses the hours per week", () => {
  const r = calculate({ gross: 41600, hoursPerWeek: 40 });
  const f = viewFigures(r, "hour");
  close(f.gross, 20);
});

test("chart top leaves room above the salary", () => {
  assert.equal(chartTop(0), 50000);
  assert.equal(chartTop(35000), 50000);
  assert.equal(chartTop(45000), 75000);
  assert.equal(chartTop(80000), 100000);
  assert.equal(chartTop(120000), 150000);
  assert.equal(chartTop(2_000_000), 3_000_000);
  for (const g of [1, 20000, 62000, 99999, 250000, 800000]) assert.ok(chartTop(g) >= g * 1.25);
});

test("nice ticks start at zero and stay within the max", () => {
  assert.deepEqual(niceTicks(50000, 5), [0, 10000, 20000, 30000, 40000, 50000]);
  assert.deepEqual(niceTicks(100000, 4), [0, 25000, 50000, 75000, 100000]);
  for (const m of [3.3, 17.5, 2916.67, 62500, 1_000_000]) {
    const t = niceTicks(m, 4);
    assert.equal(t[0], 0);
    assert.ok(t[t.length - 1] <= m + 1e-6);
    assert.ok(t.length >= 3 && t.length <= 8, `${m}: ${t.length} ticks`);
  }
  assert.deepEqual(niceTicks(0), [0]);
});

test("compact money labels", () => {
  assert.equal(compactGbp(0), "£0");
  assert.equal(compactGbp(25000), "£25k");
  assert.equal(compactGbp(2500), "£2.5k");
  assert.equal(compactGbp(1_500_000), "£1.5m");
  assert.equal(compactGbp(250), "£250");
  assert.equal(compactGbp(17.5), "£17.5");
});

test("chart series: starts at zero, rises with salary, never exceeds gross", () => {
  for (const input of [{}, { region: "scotland" as const }, { studentPlan: "plan2" as const, pensionPercent: 5 }]) {
    const s = chartSeries(input, 150000);
    assert.equal(s.length, 41);
    assert.equal(s[0].gross, 0);
    assert.equal(s[0].takeHome, 0);
    assert.equal(s[40].gross, 150000);
    for (let i = 1; i < s.length; i++) {
      assert.ok(s[i].takeHome >= s[i - 1].takeHome, `falls at £${s[i].gross}`);
      assert.ok(s[i].takeHome <= s[i].gross + 0.01);
    }
  }
});

test("chart series matches the calculator at a sample point", () => {
  const s = chartSeries({}, 50000, 10);
  const p = s.find((x) => x.gross === 25000)!;
  close(p.takeHome, calculate({ gross: 25000 }).takeHome);
});
