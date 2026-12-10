import { test } from "node:test";
import assert from "node:assert/strict";
import { redirectFor } from "./redirect-rules.mjs";
import { readFileSync } from "node:fs";

test("unbuilt salary page redirects to nearest built page", () => {
  assert.equal(redirectFor("/salary/15250-after-tax"), "/salary/15000-after-tax");
});

test("built salary page is not redirected", () => {
  assert.equal(redirectFor("/salary/175000-after-tax"), null);
});

test("take-home and hourly pages redirect", () => {
  assert.equal(redirectFor("/take-home/1000-a-month"), "/take-home/1200-a-month");
  assert.equal(redirectFor("/take-home/6500-a-month"), "/take-home/6000-a-month");
  assert.equal(redirectFor("/hourly/12-70-an-hour"), "/hourly/12-71-an-hour");
});

test("trailing slash is ignored and unknown paths are left alone", () => {
  assert.equal(redirectFor("/salary/9-after-tax/"), null);
  assert.equal(redirectFor("/about"), null);
});

test("lists match functions/_middleware.js", () => {
  const src = readFileSync(new URL("../functions/_middleware.js", import.meta.url), "utf8");
  const rules = readFileSync(new URL("./redirect-rules.mjs", import.meta.url), "utf8");
  for (const name of ["SALARY", "HOURLY", "MONTHLY"]) {
    const line = src.split("\n").find((l) => l.startsWith(`const ${name} = `));
    assert.ok(rules.includes(line), `${name} differs`);
  }
});
