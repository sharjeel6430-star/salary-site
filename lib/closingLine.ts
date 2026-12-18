// A one-sentence summary shown as the last line of the page (under the sources box), so the page's main
// keyword appears in its closing words. Built from the page's own figures; null where no summary fits.
import { calculate, gbp, TAX_YEAR } from "./tax.ts";
import { parseHourlySlug } from "./hourly.ts";
import { grossForTakeHome } from "./reverse.ts";
import { getBand } from "./nhs.ts";
import { HIDDEN_FROM_HOME, TOOLS } from "./tools.ts";

const HOURS = 37.5;
const PROPER = ["Scotland", "National", "NHS", "EV", "Child", "Statutory", "Capital", "Corporation"];

/** "Monthly salary calculator" -> "monthly salary calculator"; proper names keep their capital. */
function toolName(t: string): string {
  if (t === "Compare salaries") return "salary comparison tool";
  return PROPER.includes(t.split(" ")[0]) ? t : t.charAt(0).toLowerCase() + t.slice(1);
}

export function closingLine(path: string): string | null {
  const p = path.replace(/\/$/, "") || "/";
  if (p === "/") return `In short: our UK salary calculator shows your take-home pay for ${TAX_YEAR.label} in seconds, free and with no sign-up.`;

  let m = /^\/salary\/(\d+)-after-tax$/.exec(p);
  if (m) {
    const gross = Number(m[1]);
    const r = calculate({ gross });
    return `In short: ${gbp(gross, 0)} after tax is ${gbp(r.takeHome, 0)} a year, or ${gbp(r.takeHome / 12, 0)} a month, in ${TAX_YEAR.label} (England, Wales and Northern Ireland).`;
  }

  m = /^\/hourly\/(.+)$/.exec(p);
  if (m) {
    const rate = parseHourlySlug(m[1]);
    if (!rate) return null;
    const annual = rate * HOURS * 52;
    const r = calculate({ gross: annual, hoursPerWeek: HOURS });
    return `In short: ${gbp(rate)} an hour is ${gbp(annual, 0)} a year before tax on a ${HOURS}-hour week, and ${gbp(r.takeHome / 12, 0)} a month after tax in ${TAX_YEAR.label}.`;
  }

  m = /^\/take-home\/(\d+)-a-month$/.exec(p);
  if (m) {
    const month = Number(m[1]);
    return `In short: to take home ${gbp(month, 0)} a month after tax in ${TAX_YEAR.label}, you need a salary of about ${gbp(grossForTakeHome(month * 12), 0)} a year.`;
  }

  m = /^\/nhs-pay-bands\/(band-[\w]+)$/.exec(p);
  if (m) {
    const b = getBand(m[1]);
    if (!b) return null;
    const lo = b.points[0].salary;
    const hi = b.points[b.points.length - 1].salary;
    const range = lo === hi ? gbp(lo, 0) : `${gbp(lo, 0)} to ${gbp(hi, 0)}`;
    return `In short: the NHS ${b.name} salary is ${range} a year in ${TAX_YEAR.label}, or ${gbp(calculate({ gross: lo }).takeHome / 12, 0)} a month after tax at the entry point, before pension.`;
  }

  const tool = TOOLS.find((t) => t.href === p);
  if (tool && !HIDDEN_FROM_HOME.slice(0, 5).includes(p)) return `The ${toolName(tool.t)} is free to use, with no sign-up.`;
  return null;
}
