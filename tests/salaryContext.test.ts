// v24: the tax-position section on salary and hourly pages (lib/salaryContext.ts).
import { test } from "node:test";
import assert from "node:assert/strict";
import { salaryContext } from "../lib/salaryContext.ts";

test("salary context: band by salary", () => {
  assert.equal(salaryContext(12000).band, "none");
  assert.equal(salaryContext(30000).band, "basic");
  assert.equal(salaryContext(73000).band, "higher");
  assert.equal(salaryContext(110000).band, "taper");
  assert.equal(salaryContext(150000).band, "additional");
});

test("salary context: keeps 72p basic, 58p higher, 38p in the taper", () => {
  assert.equal(salaryContext(30000).keepPence, 72);
  assert.equal(salaryContext(73000).keepPence, 58);
  assert.equal(salaryContext(110000).keepPence, 38);
});

test("salary context: distance to threshold, HICBC and Plan 2 example", () => {
  const t = salaryContext(73000).paragraphs.join(" ");
  assert.match(t, /£22,730 of your salary sits above the £50,270 threshold/);
  assert.match(t, /takes back 65% of it/);
  assert.match(t, /Plan 2 student loan you repay 9% of pay above £29,385/);
  assert.match(salaryContext(45000).paragraphs[0], /£5,270 below the £50,270 higher-rate threshold/);
});

test("salary context: neighbouring salaries read differently", () => {
  assert.notEqual(salaryContext(73000).paragraphs.join(), salaryContext(74000).paragraphs.join());
});
