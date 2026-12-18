"use client";

// Visible breadcrumb trail plus BreadcrumbList structured data for pages that do not build their own
// (calculators, list pages, policy pages). Pages that already write their own breadcrumbs are not listed here.
import Link from "next/link";
import { usePathname } from "next/navigation";
import { TOOLS } from "@/lib/tools";
import { SITE_URL } from "@/lib/site";
import { breadcrumbSchema } from "@/components/JsonLd";

const HOME = { name: "Home", path: "/" };
const CALCS = { name: "Calculators", path: "/calculators" };

// Pages that are not in TOOLS. The trail ends at the page itself.
const EXTRA: Record<string, { name: string; parent?: { name: string; path: string } }> = {
  "/calculators": { name: "Calculators" },
  "/guides": { name: "Guides" },
  "/salary-guides": { name: "Job salary guides", parent: { name: "Guides", path: "/guides" } },
  "/salary": { name: "Salary after tax" },
  "/hourly": { name: "Hourly rates after tax" },
  "/take-home": { name: "Monthly take-home to salary" },
  "/about": { name: "About" },
  "/methodology": { name: "How we calculate", parent: { name: "About", path: "/about" } },
  "/editorial-policy": { name: "Editorial policy", parent: { name: "About", path: "/about" } },
  "/contact": { name: "Contact" },
};

function trailFor(path: string): { name: string; path: string }[] | null {
  const tool = TOOLS.find((t) => t.href === path);
  if (path !== "/" && tool) return [HOME, CALCS, { name: tool.t, path }];
  const extra = EXTRA[path];
  if (extra) return extra.parent ? [HOME, extra.parent, { name: extra.name, path }] : [HOME, { name: extra.name, path }];
  return null;
}

export function AutoBreadcrumbs() {
  const path = (usePathname() || "/").replace(/\/$/, "") || "/";
  const trail = trailFor(path);
  if (!trail) return null;
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(trail.map((t) => ({ name: t.name, url: t.path === "/" ? SITE_URL : `${SITE_URL}${t.path}` })))) }}
      />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        {trail.map((t, i) => (
          <span key={t.path}>
            {i > 0 && " › "}
            {i < trail.length - 1 ? <Link href={t.path}>{t.name}</Link> : <span aria-current="page">{t.name}</span>}
          </span>
        ))}
      </nav>
    </>
  );
}
