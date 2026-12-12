// The generated worked example and "watch out" text (lib/pageCopyAuto.ts) for every salary page.
import { test } from "node:test";
import assert from "node:assert/strict";
import { autoSalaryCopy } from "../lib/pageCopyAuto.ts";
import { SALARY_PAGES } from "../lib/site.ts";
import { calculate } from "../lib/tax.ts";

const gbp0 = (n: number) => "£" + Math.round(n).toLocaleString("en-GB");

test("auto copy: every salary page gets clean text, with its own take-home figure", () => {
  const banned = /NaN|undefined|fast-paced|is important|delve|navigat|landscape/i;
  for (const s of SALARY_PAGES) {
    const c = autoSalaryCopy(s);
    assert.ok(!banned.test(c.example + c.edge), `${s}: ${c.example} ${c.edge}`);
    assert.ok(c.example.includes(gbp0(calculate({ gross: s }).takeHome)), `${s} take-home in example`);
    assert.ok(c.link.href.startsWith("/"));
  }
});

test("auto copy: no two pages share the same worked example, and the watch-out varies by band", () => {
  const ex = new Set(SALARY_PAGES.map((s) => autoSalaryCopy(s).example));
  assert.equal(ex.size, SALARY_PAGES.length);
  const starts = new Set(SALARY_PAGES.map((s) => autoSalaryCopy(s).edge.slice(0, 25)));
  assert.ok(starts.size >= 8, `only ${starts.size} different watch-out openings`);
});

test("auto copy: band facts", () => {
  assert.match(autoSalaryCopy(10000).edge, /below the £12,570 Personal Allowance/);
  assert.match(autoSalaryCopy(48000).edge, /below the £50,270 higher-rate threshold/);
  assert.match(autoSalaryCopy(55000).edge, /£4,730 of your pay is above/);
  assert.match(autoSalaryCopy(70000).edge, /Charge of 50%/i);
  assert.match(autoSalaryCopy(110000).edge, /Between £100,000 and £125,140 your Personal Allowance falls by £1 for every £2/);
  assert.match(autoSalaryCopy(200000).edge, /Above £125,140 you have no Personal Allowance/);
});
