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
  assert.equal(NOINDEX_TEMPLATED.size, 63);
  assert.equal(Object.keys(HOME_LINKS).length, 20);
});

test("v30: threshold freeze charts and data pack exist", () => {
  for (const f of ["chart1_extra_tax_by_salary.png", "chart2_thresholds.png", "chart3_minimum_wage_weeks.png", "freeze_data_pack.zip"]) {
    assert.ok(existsSync(new URL(`../public/research/data/threshold-freeze-2026/${f}`, import.meta.url)), f);
  }
});
