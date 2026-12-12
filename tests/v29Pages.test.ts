// v29: NHS pay progression years, regional pay data and the figures quoted on the new pages.
import { test } from "node:test";
import assert from "node:assert/strict";
import { NHS_BANDS, PROGRESSION_YEARS } from "../lib/nhs.ts";
import { REGIONAL_MEDIANS, LONDON_MEDIAN, UK_MEDIAN } from "../lib/regionalPay.ts";
import { calculate } from "../lib/tax.ts";
import { TEACHER_PAY } from "../lib/teachers.ts";

test("NHS progression: one gap per step, from NHS Employers 2026/27", () => {
  for (const b of NHS_BANDS) {
    const y = PROGRESSION_YEARS[b.slug];
    assert.ok(y, b.slug);
    assert.equal(y.length, b.points.length - 1, b.slug);
  }
  assert.deepEqual(PROGRESSION_YEARS["band-5"], [2, 2]);
  assert.deepEqual(PROGRESSION_YEARS["band-7"], [2, 3]);
});

test("regional medians: London and UK match the page constants", () => {
  assert.equal(REGIONAL_MEDIANS.find((m) => m.area === "London")!.median, LONDON_MEDIAN);
  assert.equal(REGIONAL_MEDIANS.find((m) => m.area === "United Kingdom")!.median, UK_MEDIAN);
  assert.equal(Math.round(calculate({ gross: LONDON_MEDIAN }).takeHome / 12 * 100) / 100, 3447.83);
});

test("teacher scales 2026/27 match the published figures", () => {
  assert.equal(TEACHER_PAY.england.M1, 34069);
  assert.equal(TEACHER_PAY.england.U3, 52835);
  assert.equal(TEACHER_PAY.inner.M1, 41729);
});
