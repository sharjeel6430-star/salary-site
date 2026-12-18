import { test } from "node:test";
import assert from "node:assert/strict";
import { incomeTaxRows, nationalInsuranceRows, studentLoanRows } from "../lib/rateTables.ts";

test("England, Wales and NI income tax rows", () => {
  const rows = incomeTaxRows("ruk");
  assert.deepEqual(
    rows.map((r) => [r.label, r.rate, r.current]),
    [
      ["Personal Allowance", "0%", "Up to £12,570"],
      ["Basic rate", "20%", "£12,571 – £50,270"],
      ["Higher rate", "40%", "£50,271 – £125,140"],
      ["Additional rate", "45%", "Over £125,140"],
    ]
  );
  assert.equal(rows[1].previous, "£12,571 – £50,270");
});

test("Scottish income tax rows cover all six bands, with this year and last year", () => {
  const rows = incomeTaxRows("scotland");
  assert.deepEqual(
    rows.map((r) => [r.label, r.rate, r.current]),
    [
      ["Personal Allowance", "0%", "Up to £12,570"],
      ["Starter rate", "19%", "£12,571 – £16,537"],
      ["Basic rate", "20%", "£16,538 – £29,526"],
      ["Intermediate rate", "21%", "£29,527 – £43,662"],
      ["Higher rate", "42%", "£43,663 – £75,000"],
      ["Advanced rate", "45%", "£75,001 – £125,140"],
      ["Top rate", "48%", "Over £125,140"],
    ]
  );
  assert.equal(rows[1].previous, "£12,571 – £15,397");
  assert.equal(rows[2].previous, "£15,398 – £27,491");
});

test("bands are contiguous: each starts one pound above the last", () => {
  for (const region of ["ruk", "scotland"] as const) {
    const nums = incomeTaxRows(region)
      .slice(1)
      .map((r) => r.current.replace(/[£,]/g, "").match(/\d+/g)!.map(Number));
    for (let i = 1; i < nums.length; i++) {
      const prevEnd = nums[i - 1][nums[i - 1].length - 1];
      const start = nums[i][0];
      // "Over X" rows have one number and start above X; ranges start at X + 1
      assert.ok(nums[i].length === 1 ? start === prevEnd : start === prevEnd + 1, `${region} row ${i}`);
    }
  }
});

test("National Insurance rows", () => {
  const rows = nationalInsuranceRows();
  assert.deepEqual(
    rows.map((r) => [r.rate, r.current]),
    [
      ["0%", "Up to £12,570"],
      ["8%", "£12,571 – £50,270"],
      ["2%", "Over £50,270"],
      ["15%", "Over £5,000"],
    ]
  );
});

test("student loan rows, including Plan 5 not repaying in 2025/26", () => {
  const rows = studentLoanRows();
  const by = Object.fromEntries(rows.map((r) => [r.label, r]));
  assert.equal(by["Plan 1"].current, "£26,900");
  assert.equal(by["Plan 2"].current, "£29,385");
  assert.equal(by["Plan 4 (Scotland)"].current, "£33,795");
  assert.equal(by["Plan 5"].current, "£25,000");
  assert.equal(by["Plan 5"].previous, "Repayments start April 2026");
  assert.equal(by["Postgraduate Loan"].current, "£21,000");
  assert.equal(by["Postgraduate Loan"].rate, "6%");
  assert.equal(by["Plan 2"].previous, "£28,470");
});
