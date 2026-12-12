// Off-topic tools are hidden from search engines: noindex on each page, and none of them in the sitemap list.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { NOINDEX_TOOLS, TOOLS } from "../lib/tools.ts";

test("noindex: the eleven off-topic tools, and only those", () => {
  assert.deepEqual([...NOINDEX_TOOLS].sort(), ["/as-the-crow-flies-distance-calculator", "/bmi-calculator", "/capital-gains-tax-calculator", "/corporation-tax-calculator", "/fuel-cost-calculator", "/mileage-calculator", "/mortgage-calculator", "/stamp-duty-calculator", "/steps-to-miles-calculator", "/tdee-calculator", "/university-grade-calculator"]);
  for (const h of NOINDEX_TOOLS) {
    assert.ok(TOOLS.some((t) => t.href === h), `${h} is still a listed tool`);
    assert.match(readFileSync(new URL(`../app${h}/page.tsx`, import.meta.url), "utf8"), /robots: NOINDEX/, h);
  }
  for (const h of ["/net-to-gross-salary-calculator", "/nhs-take-home-pay-calculator", "/salary-sacrifice-calculator", "/hourly-to-salary"]) assert.ok(!NOINDEX_TOOLS.includes(h), `${h} stays indexed`);
});
