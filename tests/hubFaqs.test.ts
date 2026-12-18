// v28: hub leads and FAQs (lib/hubFaqs.ts) match the figures published in v26.6.
import { test } from "node:test";
import assert from "node:assert/strict";
import { salaryHub, hourlyHub, takeHomeHub } from "../lib/hubFaqs.ts";
import { salaryMeta, exactQueryLabel } from "../lib/metaOverrides.ts";

test("hub leads carry the v26.6 figures", () => {
  assert.match(salaryHub().lead, /£2,393\.30 a month/);
  assert.match(hourlyHub().lead, /£29,250 a year, about £2,048\.30 a month/);
  assert.match(takeHomeHub().lead, /about £45,112/);
  assert.match(takeHomeHub().faqs[1].a, /about £36,779/);
});

test("hub FAQs: 4 each (hourly hub 6 from v31), questions end with ?", () => {
  for (const h of [salaryHub(), hourlyHub(), takeHomeHub()]) {
    assert.equal(h.faqs.length, h === undefined ? 0 : h.faqs.some((f) => f.q.includes("real Living Wage")) ? 6 : 4);
    for (const f of h.faqs) assert.ok(f.q.endsWith("?") && f.a.length > 40);
  }
});

test("exact-query salary meta: 4 half-step pages, title <= 60, description <= 155", () => {
  for (const s of [35500, 25500, 52500, 30500]) {
    const q = exactQueryLabel(s)!;
    const m = salaryMeta(s)!;
    assert.ok(m.title.startsWith(`${q} After Tax UK`), m.title);
    assert.ok(m.title.length <= 60, `${s}: ${m.title.length}`);
    assert.ok(m.description.length <= 155, `${s}: ${m.description.length}`);
  }
  assert.equal(exactQueryLabel(35000), null);
});
