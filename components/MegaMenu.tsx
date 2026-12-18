import Link from "next/link";
import { TOOLS } from "@/lib/tools";

// Desktop menu panel: every calculator by group, plus the most searched salaries. CSS-only (hover and keyboard focus).
// On small screens the panel is hidden and the plain "All tools" link takes visitors to /calculators.
const COLUMNS: { title: string; groups: string[] }[] = [
  { title: "Pay and earnings", groups: ["Employees"] },
  { title: "Public sector and work patterns", groups: ["Sectors", "Work patterns"] },
  { title: "Self-employed and business", groups: ["Business"] },
  { title: "Life events and everyday", groups: ["Life events", "Everyday"] },
];
const SALARIES = [25000, 30000, 35000, 40000, 45000, 50000, 60000, 70000, 80000, 100000];
const label = (n: number) => `£${n / 1000}k`;

export function MegaMenu() {
  return (
    <div className="mega">
      <Link href="/calculators" className="mega-trigger" aria-haspopup="true">
        Calculators <span aria-hidden="true">▾</span>
      </Link>
      <div className="mega-panel">
        <div className="container mega-grid">
          {COLUMNS.map((c) => (
            <div key={c.title}>
              <p className="mega-title">{c.title}</p>
              <ul>
                {TOOLS.filter((t) => t.href !== "/" && c.groups.includes(t.group)).map((t) => (
                  <li key={t.href}>
                    <Link href={t.href}>{t.t}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <p className="mega-title">Popular salaries</p>
            <ul>
              {SALARIES.map((n) => (
                <li key={n}>
                  <Link href={`/salary/${n}-after-tax`}>{label(n)} after tax</Link>
                </li>
              ))}
              <li>
                <Link href="/salary">All salaries →</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
