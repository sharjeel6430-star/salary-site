// Writes one pay chart per hourly rate to public/charts/hourly/<slug>.svg (run before each build).
// The chart splits a full-time year at that rate into take-home pay, Income Tax and National Insurance.
import { mkdirSync, writeFileSync } from "node:fs";
import { HOURLY_RATES, hourlySlug } from "../lib/hourly.ts";
import { calculate, gbp, TAX_YEAR } from "../lib/tax.ts";
import { rateLabel } from "../lib/hourlyFaqs.ts";
import { HOURS, WEEKS } from "../lib/hourlyExtras.ts";

const OUT = new URL("../public/charts/hourly/", import.meta.url);
mkdirSync(OUT, { recursive: true });

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const W = 800;
const X0 = 40;
const BAR = W - 2 * X0;

for (const rate of HOURLY_RATES) {
  const annual = rate * HOURS * WEEKS;
  const r = calculate({ gross: annual, hoursPerWeek: HOURS });
  const parts = [
    { label: "Take-home", value: r.takeHome, color: "#012169" },
    { label: "Income Tax", value: r.incomeTax, color: "#C8102E" },
    { label: "National Insurance", value: r.nationalInsurance, color: "#8a94a6" },
  ];
  let x = X0;
  const bars = parts
    .map((p) => {
      const w = annual > 0 ? (p.value / annual) * BAR : 0;
      const rect = `<rect x="${x.toFixed(1)}" y="96" width="${w.toFixed(1)}" height="56" fill="${p.color}"/>`;
      x += w;
      return rect;
    })
    .join("");
  const legend = parts
    .map((p, i) => {
      const lx = X0 + i * 250;
      const pct = annual > 0 ? Math.round((p.value / annual) * 100) : 0;
      return `<rect x="${lx}" y="182" width="14" height="14" fill="${p.color}"/><text x="${lx + 22}" y="194" font-size="15" fill="#1f2937">${esc(p.label)}: ${esc(gbp(p.value, 0))} (${pct}%)</text>`;
    })
    .join("");
  const title = `${rateLabel(rate)} an hour = ${gbp(annual, 0)} a year before tax`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} 250" width="${W}" height="250" font-family="Arial, Helvetica, sans-serif" role="img">
<rect width="${W}" height="250" fill="#ffffff"/>
<text x="${X0}" y="44" font-size="24" font-weight="bold" fill="#012169">${esc(title)}</text>
<text x="${X0}" y="74" font-size="15" fill="#4b5563">${esc(`Full time, ${HOURS} hours a week, ${TAX_YEAR.label}, England, Wales and Northern Ireland`)}</text>
${bars}
${legend}
<text x="${X0}" y="234" font-size="12" fill="#6b7280">uksalarytools.co.uk</text>
</svg>
`;
  writeFileSync(new URL(`${hourlySlug(rate)}.svg`, OUT), svg);
}
console.log(`Hourly charts: ${HOURLY_RATES.length} written to public/charts/hourly/`);
