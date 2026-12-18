export const dynamic = "force-static";
import type { MetadataRoute } from "next";
import { SALARY_PAGES, SITE_URL, salaryPath } from "@/lib/site";
import { GUIDES } from "@/lib/guides";
import { NHS_BANDS } from "@/lib/nhs";
import { HOURLY_RATES, hourlyPath } from "@/lib/hourly";
import { NOINDEX_TOOLS, TOOLS } from "@/lib/tools";
import { MONTHLY_TARGETS, monthlyPath } from "@/lib/reverse";
import { lastModified } from "@/lib/lastModified";
import { NOINDEX_TEMPLATED, NOINDEX_TAKE_HOME } from "@/lib/seoTiers";
import { LEGACY_PAGES } from "@/lib/legacy";

export default function sitemap(): MetadataRoute.Sitemap {
  // The bonus tax calculator is a restored legacy page: listed once, below, with its own date.
  const tools = TOOLS.filter((t) => !NOINDEX_TOOLS.includes(t.href) && !LEGACY_PAGES.some((l) => l.path === t.href)).map((t) => (t.href === "/" ? "" : t.href));
  const lists = ["/teacher-pay-scales", "/average-salary-london", "/salary", "/hourly", "/take-home", "/nhs-pay-bands", "/guides", "/salary-guides", "/calculators", "/about", "/methodology", "/editorial-policy", "/author/sharjeel", "/data/uk-take-home-pay-2026-27", "/research/income-tax-threshold-freeze-2026", "/contact", "/privacy", "/terms"];
  return [
    ...tools.map((p) => ({ url: `${SITE_URL}${p}`, lastModified: lastModified(p || "/"), priority: p === "" ? 1 : 0.9 })),
    { url: `${SITE_URL}/salary-needed-to-live-uk-cities`, lastModified: lastModified("/salary-needed-to-live-uk-cities"), priority: 0.8 },
    ...lists.map((p) => ({ url: `${SITE_URL}${p}`, lastModified: lastModified(p), priority: 0.6 })),
    ...NHS_BANDS.map((b) => ({ url: `${SITE_URL}/nhs-pay-bands/${b.slug}`, lastModified: lastModified(`/nhs-pay-bands/${b.slug}`), priority: 0.8 })),
    ...GUIDES.map((g) => ({ url: `${SITE_URL}/guides/${g.slug}`, lastModified: lastModified(`/guides/${g.slug}`), priority: 0.6 })),
    ...SALARY_PAGES.filter((s) => !NOINDEX_TEMPLATED.has(salaryPath(s))).map((s) => ({ url: `${SITE_URL}${salaryPath(s)}`, lastModified: lastModified(salaryPath(s)), priority: 0.8 })),
    ...MONTHLY_TARGETS.filter((m) => !NOINDEX_TAKE_HOME.has(monthlyPath(m))).map((m) => ({ url: `${SITE_URL}${monthlyPath(m)}`, lastModified: lastModified(monthlyPath(m)), priority: 0.7 })),
    ...HOURLY_RATES.filter((r) => !NOINDEX_TEMPLATED.has(hourlyPath(r))).map((r) => ({ url: `${SITE_URL}${hourlyPath(r)}`, lastModified: lastModified(hourlyPath(r)), priority: 0.5 })),
    ...LEGACY_PAGES.map((l) => ({ url: `${SITE_URL}${l.path}`, lastModified: new Date(`${l.lastmod}T00:00:00Z`), priority: 0.7 })),
  ];
}
