import Link from "next/link";
import { TAX_YEAR, TAX_YEAR_2025, calculate, gbp } from "./tax";

export interface Guide {
  slug: string;
  title: string; // title tag and card heading
  description: string; // meta description and card text (160 characters or less)
  h1?: string; // page heading, if different from the title
  lead?: string; // first paragraph, if different from the description
  body?: () => React.ReactNode; // hand-written JSX
  markdown?: string; // file in content/guides rendered as the body (after any JSX body)
  image?: { src: string; alt: string; width: number; height: number }; // hero photo under the lead (job salary guides, v24)
  // Guest contributions: shown with the contributor's byline instead of ours, and without our author schema.
  guest?: { name: string; url: string; published: string; publishedIso: string; checked: string };
}

const ex40 = calculate({ gross: 40000 });

export const GUIDES: Guide[] = [
  {
    slug: "uk-tax-bands-2026-27",
    title: `UK Tax Brackets ${TAX_YEAR.label}: Income Tax Bands and Rates`,
    description: `UK tax brackets for ${TAX_YEAR.label} and 2025/26: Income Tax bands and rates, the £12,570 Personal Allowance and its taper, for all four UK nations.`,
    markdown: "uk-tax-bands-additions.md",
    body: () => (
      <>
        <p>
          The {TAX_YEAR.label} tax year runs from 6 April 2026 to 5 April 2027. The Personal Allowance stays at £12,570,
          and the thresholds are frozen until April 2031.
        </p>
        <h2>England, Wales and Northern Ireland</h2>
        <table>
          <thead>
            <tr><th>Band</th><th>Taxable income</th><th>Rate</th></tr>
          </thead>
          <tbody>
            <tr><td>Personal Allowance</td><td>Up to £12,570</td><td>0%</td></tr>
            <tr><td>Basic rate</td><td>£12,571 – £50,270</td><td>20%</td></tr>
            <tr><td>Higher rate</td><td>£50,271 – £125,140</td><td>40%</td></tr>
            <tr><td>Additional rate</td><td>Over £125,140</td><td>45%</td></tr>
          </tbody>
        </table>
        <h2>Scotland</h2>
        <p>
          Scotland sets its own rates: 19% starter, 20% basic, 21% intermediate, 42% higher, 45% advanced and 48% top. See
          the full table on our <Link href="/scotland-salary-calculator">Scotland salary calculator</Link>.
        </p>
        <h3>Scottish tax brackets {TAX_YEAR.label} and 2025/26</h3>
        <table>
          <thead>
            <tr><th>Band</th><th>Rate</th><th>{TAX_YEAR.label} (gross income)</th><th>2025/26 (gross income)</th></tr>
          </thead>
          <tbody>
            {TAX_YEAR.bands.scotland.map((b, i) => {
              const row = (bands: readonly { upTo: number }[]) => {
                const lower = i === 0 ? 0 : bands[i - 1].upTo;
                const upper = bands[i].upTo;
                const pa = TAX_YEAR.personalAllowance;
                // The Personal Allowance is fully withdrawn at £125,140, so the top bands are shown as gross income.
                if (upper === Infinity) return "Over £125,140";
                if (upper >= 125140) return `${gbp(pa + lower + 1, 0)} – £125,140`;
                return `${gbp(pa + lower + 1, 0)} – ${gbp(pa + upper, 0)}`;
              };
              return (
                <tr key={b.name}>
                  <td>{b.name}</td>
                  <td>{Math.round(b.rate * 100)}%</td>
                  <td>{row(TAX_YEAR.bands.scotland)}</td>
                  <td>{row(TAX_YEAR_2025.bands.scotland)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p className="muted">Assumes the standard £12,570 Personal Allowance, which is reduced above £100,000.</p>
        <h2>UK tax brackets 2025/26</h2>
        <p>
          In England, Wales and Northern Ireland the 2025/26 tax brackets were exactly the same as in {TAX_YEAR.label}:
          0% up to £12,570, 20% to £50,270, 40% to £125,140 and 45% above that. In Scotland the starter and basic rate
          bands were narrower in 2025/26, as the table above shows.
        </p>
        <h2>Personal Allowance {TAX_YEAR.label}</h2>
        <p>
          The Personal Allowance is the amount of income you can earn each tax year before paying any Income Tax. It is{" "}
          <strong>£12,570</strong> in {TAX_YEAR.label}, the same as in 2025/26, and it is frozen until April 2031. It applies
          across the UK, including Scotland.
        </p>
        <ul>
          <li>
            <strong>Over £100,000:</strong> you lose £1 of allowance for every £2 of adjusted net income above £100,000, so
            it is gone completely at £125,140.
          </li>
          <li>
            <strong>Marriage Allowance:</strong> if you earn less than £12,570, you can transfer £1,260 of your allowance to
            a spouse or civil partner who is a basic-rate taxpayer, saving them up to £252 a year.
          </li>
          <li>
            <strong>Your tax code</strong> tells your employer how much allowance to give you. The standard code is 1257L
            (S1257L in Scotland, C1257L in Wales).
          </li>
        </ul>
        <h2>The £100,000 Personal Allowance trap</h2>
        <p>
          Your Personal Allowance goes down by £1 for every £2 of adjusted net income over £100,000, and disappears at
          £125,140. In that range you effectively pay 60% Income Tax plus 2% NI. Paying more into a pension through salary
          sacrifice is a common way to bring your income back under £100,000.
        </p>
        <h2>Worked example</h2>
        <p>
          On a £40,000 salary: £12,570 is tax-free, and the remaining £27,430 is taxed at 20%, giving{" "}
          {gbp(ex40.incomeTax)} Income Tax. Add {gbp(ex40.nationalInsurance)} National Insurance and the take-home pay is{" "}
          {gbp(ex40.takeHome)}. <Link href="/salary/40000-after-tax">See the full £40,000 breakdown</Link>.
        </p>
      </>
    ),
  },
  {
    slug: "national-insurance-explained",
    title: `National Insurance Explained ${TAX_YEAR.label}`,
    description: `Employee and employer National Insurance rates and thresholds for ${TAX_YEAR.label}, with worked examples, what NI pays for, and how to pay less legally.`,
    markdown: "national-insurance-explained.md",
  },
  {
    slug: "student-loan-repayments",
    title: `Student Loan Repayment Thresholds ${TAX_YEAR.label}`,
    description: `How much you repay on Plan 1, 2, 4, 5 and Postgraduate Loans in ${TAX_YEAR.label}, with a repayment table by salary and when loans are written off.`,
    lead: `How much you repay on Plan 1, 2, 4, 5 and Postgraduate Loans in ${TAX_YEAR.label}, with a repayment table by salary, when loans are written off, and whether overpaying is worth it.`,
    markdown: "student-loan-repayments.md",
  },
  {
    slug: "salary-sacrifice-pension",
    title: "Salary Sacrifice vs Net Pay vs Relief at Source",
    h1: "Salary Sacrifice vs Net Pay vs Relief at Source: Which Pension Saves More?",
    description: `How the three ways of paying into a workplace pension affect your tax, NI, student loan and take-home pay, with ${TAX_YEAR.label} examples.`,
    lead: `How the three ways of paying into a workplace pension affect your Income Tax, National Insurance, student loan and take-home pay, with ${TAX_YEAR.label} examples at £40,000 and £60,000.`,
    markdown: "salary-sacrifice-pension.md",
  },
  {
    slug: "executor-six-month-budget",
    title: "The Real Cost of Being an Executor: A Six-Month Budget",
    description:
      "Being an executor can cost real money before the estate pays anything back: probate fees, Inheritance Tax deadlines and the running costs of an empty home.",
    lead: "Being an executor is unpaid work that can cost real money before the estate pays anything back. This guide sets out the first six months in order, with the figures GOV.UK gives, so you can plan the cash you may need to find and when.",
    markdown: "executor-six-month-budget.md",
    guest: {
      name: "LWR Group",
      url: "https://www.lwrgroup.co.uk/",
      published: "25 November 2026",
      publishedIso: "2026-11-25",
      checked: "November 2026",
    },
  },
  // v24, 30 Nov 2026: job salary guides (pay by role + 2026/27 take-home). Figures re-checked in tests/jobSalaries.test.ts.
  {
    slug: "firefighter-salary-uk",
    title: "Firefighter Salary UK 2026: Pay by Rank and Take-Home",
    description: "A UK firefighter earns £31,539 in development and £40,358 once competent from July 2026. See every rank's pay and monthly take-home after tax.",
    lead: "A wholetime firefighter in the UK earns £31,539 a year while in development and £40,358 once competent. That leaves about £2,186 and £2,715 a month after tax and National Insurance. These are the national rates from 1 July 2026, after a 3.8% pay award.",
    markdown: "firefighter-salary-uk.md",
    image: { src: "/images/job-salaries/firefighter-salary-uk.jpg", alt: "Firefighter in helmet and protective kit standing in front of fire engines", width: 1200, height: 800 },
  },
  {
    slug: "dentist-salary-uk",
    title: "Dentist Salary UK: NHS vs Private Pay and Take-Home",
    description: "Self-employed dentists in England averaged £83,000 taxable income in 2024/25. See trainee, consultant and associate pay, plus take-home after tax.",
    lead: "A self-employed dentist in England made an average of £83,000 taxable income in 2024/25, about £4,954 a month after tax and National Insurance. New graduates in dental foundation training earn £43,893, and NHS consultant dentists earn £113,565 to £150,569.",
    markdown: "dentist-salary-uk.md",
    image: { src: "/images/job-salaries/dentist-salary-uk.jpg", alt: "Dentist talking with a smiling patient in a dental chair", width: 900, height: 600 },
  },
  {
    slug: "gp-salary-uk",
    title: "GP Salary UK 2026: Salaried vs Partner Pay After Tax",
    description: "Salaried GPs earn £78,699 to £118,759 from April 2026, and GP partners in England averaged £164,200. See monthly take-home for each.",
    lead: "A salaried GP in England is paid between £78,699 and £118,759 from 1 April 2026, which is £4,684 to £6,307 a month after tax. GP partners earn more: their average income before tax in England was £164,200 in 2024/25.",
    markdown: "gp-salary-uk.md",
    image: { src: "/images/job-salaries/gp-salary-uk.jpg", alt: "Smiling GP with a clipboard talking to a mother and daughter", width: 800, height: 533 },
  },
  {
    slug: "paramedic-salary-uk",
    title: "Paramedic Salary UK by NHS Band and Take-Home",
    description: "Newly qualified paramedics start on £32,073 (Band 5) and move to Band 6 (£39,959 to £48,117). See 2026/27 pay and monthly take-home.",
    lead: "A newly qualified paramedic in England starts on £32,073 (Band 5), about £2,218 a month after tax. After the two-year newly qualified programme you move to Band 6, which pays £39,959 to £48,117 from 1 April 2026.",
    markdown: "paramedic-salary-uk.md",
    image: { src: "/images/job-salaries/paramedic-salary-uk.jpg", alt: "Paramedics in hi-vis ambulance jackets treating a patient inside an ambulance", width: 895, height: 543 },
  },
  {
    slug: "pharmacist-salary-uk",
    title: "Pharmacist Salary UK 2026 and Take-Home Pay",
    description: "NHS pharmacists start on Band 6 (£39,959 to £48,117 from April 2026). See Band 7 and 8a pay, community pharmacy pay and monthly take-home.",
    lead: "A newly qualified pharmacist in the NHS usually starts on Band 6, which pays £39,959 to £48,117 in England from 1 April 2026. That is £2,691 to £3,180 a month after tax. Specialist pharmacists move up to Band 7 (£49,387 to £56,515) and beyond.",
    markdown: "pharmacist-salary-uk.md",
    image: { src: "/images/job-salaries/pharmacist-salary-uk.jpg", alt: "Pharmacist taking a medicine box from a pharmacy shelf", width: 768, height: 512 },
  },
  {
    slug: "pilot-salary-uk",
    title: "Pilot Salary UK: From First Officer to Captain",
    description: "UK airline pilots earn about £47,000 when starting and up to £150,000 when experienced. See monthly take-home at each level after 2026/27 tax.",
    lead: "A UK airline pilot earns around £47,000 a year when starting and up to £150,000 when experienced, according to the government's National Careers Service. That is about £3,113 to £7,607 a month after tax and National Insurance.",
    markdown: "pilot-salary-uk.md",
    image: { src: "/images/job-salaries/pilot-salary-uk.jpg", alt: "Airline pilot adjusting overhead controls in a cockpit", width: 1024, height: 682 },
  },
  {
    slug: "electrician-salary-uk",
    title: "Electrician Salary UK 2026: Employed vs Self-Employed",
    description: "JIB electricians earn £18.38 to £22.70 an hour from January 2026, about £35,841 to £44,265 a year. See take-home for employed and self-employed sparks.",
    lead: "An electrician on the JIB national rate earns £18.38 an hour from 5 January 2026, about £35,841 a year on a 37.5-hour week. Approved electricians earn £20.08 and technicians £22.70 an hour, which is £2,643 to £2,949 a month after tax.",
    markdown: "electrician-salary-uk.md",
    image: { src: "/images/job-salaries/electrician-salary-uk.jpg", alt: "Electrician in a hard hat and safety glasses wiring a distribution board", width: 1000, height: 667 },
  },
  {
    slug: "midwife-salary-uk",
    title: "Midwife Salary UK by NHS Band and Take-Home",
    description: "Newly qualified midwives start on Band 5 (£32,073) and move to Band 6 (£39,959 to £48,117) after preceptorship. See 2026/27 pay and take-home.",
    lead: "A newly qualified midwife in England starts on Band 5, £32,073 a year from 1 April 2026, about £2,218 a month after tax. After preceptorship most midwives move to Band 6 (£39,959 to £48,117), and senior or specialist midwives reach Band 7 and above.",
    markdown: "midwife-salary-uk.md",
    image: { src: "/images/job-salaries/midwife-salary-uk.jpg", alt: "Smiling midwife in blue scrubs handing a newborn baby to the mother on a maternity ward", width: 1200, height: 613 },
  },
  {
    slug: "lawyer-salary-uk",
    title: "Lawyer and Solicitor Salary UK 2026",
    description: "UK solicitors earn about £30,000 when starting and £80,000 when experienced. See trainee pay, solicitor salaries and monthly take-home after tax.",
    lead: "A solicitor in the UK earns about £30,000 a year when starting and around £80,000 when experienced, according to the National Careers Service. After tax and National Insurance that is about £2,093 to £4,746 a month. Pay at large City firms can be far higher.",
    markdown: "lawyer-salary-uk.md",
    image: { src: "/images/job-salaries/lawyer-salary-uk.jpg", alt: "Solicitor signing documents with a client, with scales of justice and a gavel on the desk", width: 1200, height: 806 },
  },
  {
    slug: "accountant-salary-uk",
    title: "Accountant Salary UK 2026: Trainee to Qualified",
    description: "UK accountants earn about £25,000 when starting and up to £60,000 when experienced. See pay by role and monthly take-home after 2026/27 tax.",
    lead: "A UK accountant earns about £25,000 a year when starting and up to around £60,000 when experienced, according to the National Careers Service. That is roughly £1,793 to £3,780 a month after tax. Accounting technicians earn £24,000 to £35,000.",
    markdown: "accountant-salary-uk.md",
    image: { src: "/images/job-salaries/accountant-salary-uk.jpg", alt: "Accountant using a calculator beside printed financial charts", width: 1200, height: 799 },
  },
];

export const getGuide = (slug: string) => GUIDES.find((g) => g.slug === slug);

export const JOB_SALARY_SLUGS = GUIDES.filter((g) => g.image).map((g) => g.slug);
