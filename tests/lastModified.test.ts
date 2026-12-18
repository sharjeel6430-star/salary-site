// Sitemap dates: the pages changed on 19 Nov 2026 get that date; the rest keep the baseline.
import { test } from "node:test";
import assert from "node:assert/strict";
import { lastModified, CHANGED_PATHS, BASELINE_DATE } from "../lib/lastModified.ts";

test("sitemap dates: 360 changed pages, everything else on the baseline date", () => {
  assert.equal(CHANGED_PATHS.length, 360); // v30 (18 Dec) adds the take-home pages and the pages given a closing line or fix; v31 adds 12 hourly rates // v22 adds /child-benefit-calculator to the 2026-11-24 set; v23 adds the executor guide; v24 (10 Dec) adds 6 copy pages and the tier titles; v28 (12 Dec) adds the tax guides, NHS hub and every hourly page; v29 adds P45, PAYE, teacher pay scales, London salary, the NHS calculator and 11 band pages
  assert.equal(lastModified("/guides").toISOString().slice(0, 10), "2026-12-12");
  assert.equal(lastModified("/guides/executor-six-month-budget").toISOString().slice(0, 10), "2026-12-18");
  assert.equal(lastModified("/national-insurance-calculator").toISOString().slice(0, 10), "2026-12-18");
  assert.equal(lastModified("/research/income-tax-threshold-freeze-2026").toISOString().slice(0, 10), "2026-12-18");
  assert.equal(lastModified("/").toISOString().slice(0, 10), "2026-12-18");
  assert.equal(lastModified("/salary/40000-after-tax").toISOString().slice(0, 10), "2026-12-18");
  assert.equal(lastModified("/hourly/16-50-an-hour").toISOString().slice(0, 10), "2026-12-18");
  assert.equal(lastModified("/salary/41000-after-tax").toISOString().slice(0, 10), "2026-12-18");
  assert.equal(lastModified("/hourly/12-50-an-hour").toISOString().slice(0, 10), "2026-12-18");
  assert.equal(lastModified("/hourly/11-an-hour").toISOString().slice(0, 10), "2026-12-18");
  assert.equal(lastModified("/nhs-pay-bands").toISOString().slice(0, 10), "2026-12-12");
  for (const p of ["/guides/p45", "/teacher-pay-scales", "/average-salary-london"]) assert.equal(lastModified(p).toISOString().slice(0, 10), "2026-12-12", p);
  assert.equal(lastModified("/mileage-calculator").toISOString().slice(0, 10), "2026-12-18");
  assert.equal(lastModified("/nhs-pay-bands/band-7").toISOString().slice(0, 10), "2026-12-18");
  assert.equal(lastModified("/guides/bonus-tax").toISOString().slice(0, 10), BASELINE_DATE);
  assert.equal(lastModified("/salary/28500-after-tax").toISOString().slice(0, 10), "2026-12-18");
  assert.equal(lastModified("/hourly/32-an-hour").toISOString().slice(0, 10), "2026-12-18");
});
