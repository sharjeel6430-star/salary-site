// v24 job salary guides: every PAYE take-home figure in the tables must match the site's own calculator
// (2026/27, England/Wales/NI, no pension or student loan). Fails each April until the guides are updated.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { calculate } from "../lib/tax.ts";

const JOBS = ["firefighter", "dentist", "gp", "paramedic", "pharmacist", "pilot", "electrician", "midwife", "lawyer", "accountant"];
const md = (j: string) => readFileSync(new URL(`../content/guides/${j}-salary-uk.md`, import.meta.url), "utf8");
const money = (n: number) => "£" + Math.round(n).toLocaleString("en-GB");
const num = (s: string) => Number(s.replace(/[£,]/g, ""));
// Rows whose pay is self-employed profit (Class 4 NI), checked separately below.
const SELF_EMPLOYED = /Self-employed|GP partner/;

test("job salary guides: PAYE take-home in every table matches the calculator", () => {
  let checked = 0;
  for (const j of JOBS) {
    const lines = md(j).split("\n").filter((l) => l.startsWith("| ") && !l.startsWith("| ---"));
    for (const l of lines) {
      const c = l.split("|").slice(1, -1).map((x) => x.trim());
      if (!/^£[\d,.]+$/.test(c[1] ?? "") || SELF_EMPLOYED.test(c[0])) continue;
      if (j === "electrician") {
        // Hourly | yearly (37.5 h × 52) | take-home a month
        const yearly = num(c[2]);
        assert.equal(yearly, Math.round(num(c[1]) * 1950), `${j}: ${c[0]} yearly`);
        assert.equal(c[3], money(calculate({ gross: yearly }).takeHome / 12), `${j}: ${c[0]} monthly`);
      } else if (j === "accountant") {
        const [lo, hi] = c[3].split("–").map((x) => x.trim());
        assert.equal(lo, money(calculate({ gross: num(c[1]) }).takeHome / 12), `${j}: ${c[0]} starter`);
        assert.equal(hi, money(calculate({ gross: num(c[2]) }).takeHome / 12), `${j}: ${c[0]} experienced`);
      } else {
        const r = calculate({ gross: num(c[1]) });
        assert.equal(c[2], money(r.takeHome), `${j}: ${c[0]} yearly`);
        assert.equal(c[3], money(r.takeHome / 12), `${j}: ${c[0]} monthly`);
      }
      checked++;
    }
  }
  assert.ok(checked >= 45, `checked ${checked} rows`);
});

test("job salary guides: self-employed rows use Class 4 NI (6% / 2%)", () => {
  const se = (p: number) => {
    const r = calculate({ gross: p });
    const c4 = Math.max(0, Math.min(p, 50270) - 12570) * 0.06 + Math.max(0, p - 50270) * 0.02;
    return p - r.incomeTax - c4;
  };
  for (const [j, p] of [["dentist", 83000], ["dentist", 86100], ["dentist", 87600], ["gp", 164200]] as const) {
    const row = md(j).split("\n").find((l) => l.includes(money(p)) && SELF_EMPLOYED.test(l))!;
    assert.ok(row, `${j} ${p}`);
    assert.ok(row.includes(money(se(p))) && row.includes(money(se(p) / 12)), `${j} ${p}: ${row}`);
  }
});

test("job salary guides: each has a hero image file", () => {
  for (const j of JOBS) assert.ok(existsSync(new URL(`../public/images/job-salaries/${j}-salary-uk.jpg`, import.meta.url)), j);
});
