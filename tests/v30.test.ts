import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { closingLine } from "../lib/closingLine.ts";
import { HOME_LINKS } from "../lib/homeLinks.ts";
import { NOINDEX_TOOLS, HIDDEN_FROM_HOME } from "../lib/tools.ts";
import { NOINDEX_TAKE_HOME, NOINDEX_TEMPLATED } from "../lib/seoTiers.ts";

test("v30: closing line carries the page's own figures", () => {
  assert.equal(closingLine("/salary/35000-after-tax"), "In short: £35,000 after tax is £28,720 a year, or £2,393 a month, in 2026/27 (England, Wales and Northern Ireland).");
  assert.match(closingLine("/hourly/15-an-hour") ?? "", /^In short: £15\.00 an hour is £29,250 a year before tax/);
  assert.match(closingLine("/take-home/2000-a-month") ?? "", /to take home £2,000 a month after tax/);
  assert.match(closingLine("/nhs-pay-bands/band-5") ?? "", /NHS Band 5 salary is £32,073 to £39,043 a year/);
  assert.equal(closingLine("/national-insurance-calculator"), "The National Insurance calculator is free to use, with no sign-up.");
  assert.equal(closingLine("/compare-salaries"), "The salary comparison tool is free to use, with no sign-up.");
  assert.equal(closingLine("/bmi-calculator"), null, "noindex tools get no line");
  assert.equal(closingLine("/about"), null);
});

test("v30: live v29.3 settings carried into the source", () => {
  assert.equal(NOINDEX_TOOLS.length, 5);
  assert.equal(HIDDEN_FROM_HOME.length, 11);
  assert.equal(NOINDEX_TAKE_HOME.size, 0);
  assert.equal(NOINDEX_TEMPLATED.size, 59); // v31: the four hourly pages are indexed too
  assert.equal(Object.keys(HOME_LINKS).length, 20);
});

test("v30: threshold freeze charts and data pack exist", () => {
  for (const f of ["chart1_extra_tax_by_salary.png", "chart2_thresholds.png", "chart3_minimum_wage_weeks.png", "freeze_data_pack.zip"]) {
    assert.ok(existsSync(new URL(`../public/research/data/threshold-freeze-2026/${f}`, import.meta.url)), f);
  }
});

test("v31: hourly pages all indexed, new rates and notes", async () => {
  const { HOURLY_RATES, hourlyPath } = await import("../lib/hourly.ts");
  const { rateNote, periods, overtime, comparisons } = await import("../lib/hourlyExtras.ts");
  assert.equal(HOURLY_RATES.length, 66);
  for (const r of HOURLY_RATES) assert.ok(!NOINDEX_TEMPLATED.has(hourlyPath(r)), hourlyPath(r));
  for (const r of [12.21, 12.6, 13.45, 14.1, 14.8, 15.45]) assert.ok(HOURLY_RATES.includes(r), String(r));
  assert.match(rateNote(14.1) ?? "", /real Living Wage outside London/);
  assert.match(rateNote(15.45) ?? "", /London Living Wage/);
  assert.match(rateNote(12.21) ?? "", /April 2025 to March 2026/);
  assert.equal(rateNote(16), null);
  const p = periods(15);
  assert.equal(Math.round(p[0].gross), 29250);
  assert.equal(Math.round(p[0].takeHome), 24580);
  assert.ok(Math.abs(p[0].scotland - p[0].takeHome) < 500, "Scotland differs a little");
  assert.equal(overtime(20)[1].rate, 30);
  assert.equal(comparisons(14.1)[2].diffHour, 0);
});
