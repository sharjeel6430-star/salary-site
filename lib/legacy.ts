// v28 (12 Dec 2026): pages restored from the v26.6 build because their source was not on GitHub.
// The built files live in legacy/v26-6/ and scripts/copy-legacy.mjs copies them into out/ after each build,
// without overwriting anything this build made. When the source is found, rebuild these pages from it,
// delete the matching files from legacy/v26-6/ and remove them from this list.
export const LEGACY_JOB_GUIDES = [
  { slug: "accountant-salary", title: "Accountant Salary UK 2026/27: Pay & Take-Home" },
  { slug: "ai-engineer-salary", title: "AI Engineer Salary UK 2026/27: Pay & Take-Home" },
  { slug: "dentist-salary", title: "Dentist Salary UK 2026/27: Pay & Take-Home" },
  { slug: "electrician-salary", title: "Electrician Salary UK 2026/27: Pay & Take-Home" },
  { slug: "firefighter-salary", title: "Firefighter Salary UK 2026/27: Pay & Take-Home" },
  { slug: "lawyer-salary", title: "Lawyer Salary UK 2026/27: Pay & Take-Home" },
  { slug: "paramedic-salary", title: "Paramedic Salary UK 2026/27: Pay & Take-Home" },
  { slug: "pharmacist-salary", title: "Pharmacist Salary UK 2026/27: Pay & Take-Home" },
  { slug: "pilot-salary", title: "Pilot Salary UK 2026/27: Pay & Take-Home" },
];

/** Every restored URL with the lastmod date it had in the v26.6 sitemap. */
export const LEGACY_PAGES: { path: string; lastmod: string }[] = [
  { path: "/bonus-tax-calculator", lastmod: "2026-11-25" },
  { path: "/guides/bonus-tax", lastmod: "2026-11-25" },
  ...LEGACY_JOB_GUIDES.map((g) => ({ path: `/salary-guides/${g.slug}`, lastmod: "2026-12-01" })),
];
