> **Read this first (since v52, 25 Dec 2026).** The live website is the ready-built folder **`site/`**. Both deploy workflows check that folder and upload it as it is.
> Make every edit in `site/`. Do not run `npm run build` to deploy: the Next.js source in this repo is older (v33) and would bring back old pages.
> Push a `v...` branch for a preview. Push to `production` to go live.

# UK Salary Tools

Free UK take-home pay calculators and salary guides for 2026/27, live at **[www.uksalarytools.co.uk](https://www.uksalarytools.co.uk)**.

Built with Next.js as a static site, so every page is plain HTML and loads fast.

## What's inside

| Tool | Example URL |
|---|---|
| Main take-home pay calculator (income tax, National Insurance, student loan, pension, bonus) | `/` |
| Scotland salary calculator | `/scotland-salary-calculator` |
| NHS take-home pay calculator and pay band pages | `/nhs-take-home-pay-calculator`, `/nhs-pay-bands/band-5` |
| Pro rata salary calculator | `/pro-rata-salary-calculator` |
| Salary sacrifice calculator | `/salary-sacrifice-calculator` |
| Hourly to salary converter and hourly rate pages | `/hourly-to-salary`, `/hourly/12-71-an-hour` |
| Salary table and "£X after tax" pages | `/salary`, `/salary/30000-after-tax` |
| Guides: tax bands, National Insurance, student loans, pensions | `/guides` |

About, Privacy, `sitemap.xml` and `robots.txt` are included.

The keyword research behind each page is in [`KEYWORDS.md`](KEYWORDS.md).

## Tax rates

All tax rates live in one file, `lib/tax.ts`. Each April, update the figures there and run `npm test`. The tests check the tax maths against known HMRC results.

## Run it locally

You need [Node.js](https://nodejs.org) (LTS).

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Commands

- `npm run dev`: local preview with live reload
- `npm run build`: production build, written to the `out/` folder (static export)
- `npm test`: runs the test suite (tax maths, search index, page copy, and more)

## Site settings

- Site name: `lib/site.ts` → `SITE_NAME`
- Site URL: `lib/site.ts` → defaults to `https://www.uksalarytools.co.uk`, overridable with `NEXT_PUBLIC_SITE_URL`
