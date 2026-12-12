// v29 (12 Dec 2026): median gross annual pay for full-time employees by place of work, April 2026 (provisional),
// from ONS Annual Survey of Hours and Earnings 2026 (published 22 October 2026). Revised by ONS a year later.
// London monthly pay: GLA Labour Market Update, July 2026 (HMRC PAYE Real Time Information, June 2026, all employees).
import type { Region } from "./tax.ts";

export const ASHE_YEAR = "April 2026 (provisional)";
export const REGIONAL_MEDIANS: { area: string; median: number; region: Region }[] = [
  { area: "London", median: 53132, region: "ruk" },
  { area: "Scotland", median: 41466, region: "scotland" },
  { area: "South East", median: 41664, region: "ruk" },
  { area: "England", median: 41198, region: "ruk" },
  { area: "United Kingdom", median: 40911, region: "ruk" },
  { area: "Northern Ireland", median: 38203, region: "ruk" },
  { area: "Wales", median: 37330, region: "ruk" },
  { area: "North East", median: 36460, region: "ruk" },
];
export const LONDON_MEDIAN = 53132;
export const UK_MEDIAN = 40911;
export const LONDON_PAYE_MONTHLY = { amount: 3100, month: "June 2026", growth: 4.4 };
