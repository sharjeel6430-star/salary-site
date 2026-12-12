// Sitemap dates: the pages changed on 19 Nov 2026 get that date; the rest keep the baseline.
import { test } from "node:test";
import assert from "node:assert/strict";
import { lastModified, CHANGED_PATHS, BASELINE_DATE } from "../lib/lastModified.ts";

test("sitemap dates: 245 changed pages, everything else on the baseline date", () => {
  assert.equal(CHANGED_PATHS.length, 245); // v22 adds /child-benefit-calculator to the 2026-11-24 set; v23 adds the executor guide; v24 adds 6 copy pages and the rewritten tier titles, all dated 2026-12-10
  assert.equal(lastModified("/guides").toISOString().slice(0, 10), "2026-11-25");
  assert.equal(lastModified("/guides/executor-six-month-budget").toISOString().slice(0, 10), "2026-11-25");
  assert.equal(lastModified("/national-insurance-calculator").toISOString().slice(0, 10), "2026-11-21");
  assert.equal(lastModified("/research/income-tax-threshold-freeze-2026").toISOString().slice(0, 10), "2026-11-20");
  assert.equal(lastModified("/").toISOString().slice(0, 10), "2026-11-20");
  assert.equal(lastModified("/salary/40000-after-tax").toISOString().slice(0, 10), "2026-12-12");
  assert.equal(lastModified("/hourly/16-50-an-hour").toISOString().slice(0, 10), "2026-11-24");
  assert.equal(lastModified("/salary/41000-after-tax").toISOString().slice(0, 10), "2026-12-12");
  assert.equal(lastModified("/hourly/12-50-an-hour").toISOString().slice(0, 10), "2026-12-10"); // title rewritten 10 Dec (v24)
  assert.equal(lastModified("/hourly/11-an-hour").toISOString().slice(0, 10), BASELINE_DATE);
  assert.equal(lastModified("/mileage-calculator").toISOString().slice(0, 10), BASELINE_DATE);
  assert.equal(lastModified("/salary/28500-after-tax").toISOString().slice(0, 10), "2026-12-12");
  assert.equal(lastModified("/hourly/32-an-hour").toISOString().slice(0, 10), "2026-12-10");
});
