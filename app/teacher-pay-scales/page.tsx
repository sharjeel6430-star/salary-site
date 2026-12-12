import type { Metadata } from "next";
import { Byline } from "@/components/Byline";
import Link from "next/link";
import { JsonLd, Faqs, faqSchema, breadcrumbSchema } from "@/components/JsonLd";
import { TEACHER_AREAS, TEACHER_POINTS, TEACHER_PAY, teacherTakeHome } from "@/lib/teachers";
import { gbp, TAX_YEAR } from "@/lib/tax";
import { SITE_URL } from "@/lib/site";
import { shortTitle } from "@/lib/titleOverrides";

// v29 (12 Dec 2026): information page for "teacher pay scale(s)" and "british teacher salary".
// The calculator page (/teacher-take-home-pay-calculator) keeps the "take home pay calculator" intent.
// Figures: lib/teachers.ts (3.5% award from 1 September 2026, checked against published 2026/27 scales).
export const metadata: Metadata = {
  title: shortTitle("/teacher-pay-scales"),
  description:
    "Teacher pay scales 2026/27 for England: M1 to U3 in all four pay areas, with monthly take-home after tax, NI and Teachers' Pension, and the 2027 rise.",
  alternates: { canonical: "/teacher-pay-scales" },
};

export default function TeacherPayScales() {
  const eng = TEACHER_PAY.england;
  const inner = TEACHER_PAY.inner;
  const m1 = teacherTakeHome(eng.M1);
  const u3 = teacherTakeHome(eng.U3);
  const faqs = [
    {
      q: "What are the teacher pay scales for 2026/27?",
      a: `Outside London, the main pay range runs from ${gbp(eng.M1, 0)} (M1) to ${gbp(eng.M6, 0)} (M6), and the upper pay range from ${gbp(eng.U1, 0)} (U1) to ${gbp(eng.U3, 0)} (U3), from 1 September 2026.`,
    },
    {
      q: "How much does a new teacher earn in 2026/27?",
      a: `A new teacher on M1 earns ${gbp(eng.M1, 0)} outside London and ${gbp(inner.M1, 0)} in Inner London. Outside London that is about ${gbp(m1.takeHome / 12)} a month after Income Tax, National Insurance and a ${(m1.rate * 100).toFixed(1)}% Teachers' Pension contribution.`,
    },
    {
      q: "How much is the 2026 teacher pay rise?",
      a: "Teachers in England received a 3.5% pay award from 1 September 2026, and a further 3% has been agreed for 1 September 2027.",
    },
    {
      q: "How do teachers move up the pay scale?",
      a: "On the main pay range you usually move up one point each year, based on your performance review. To move from M6 to the upper pay range, you apply to your school, which assesses you against the criteria in the School Teachers' Pay and Conditions Document.",
    },
    {
      q: "How much do teachers earn in London?",
      a: `London teachers are paid on higher scales. M1 is ${gbp(TEACHER_PAY.fringe.M1, 0)} in the London Fringe, ${gbp(TEACHER_PAY.outer.M1, 0)} in Outer London and ${gbp(inner.M1, 0)} in Inner London, rising to ${gbp(inner.U3, 0)} at U3 in Inner London.`,
    },
  ];

  return (
    <>
      <JsonLd
        data={[
          faqSchema(faqs),
          breadcrumbSchema([
            { name: "Home", url: SITE_URL },
            { name: "Teacher pay scales", url: `${SITE_URL}/teacher-pay-scales` },
          ]),
        ]}
      />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> › Teacher pay scales
      </nav>
      <h1>Teacher Pay Scales {TAX_YEAR.label}: England Salaries and Take-Home Pay</h1>
      <Byline />
      <p className="lead">
        Teacher pay scales for {TAX_YEAR.label} start at <strong>{gbp(eng.M1, 0)}</strong> (M1) and rise to{" "}
        <strong>{gbp(eng.U3, 0)}</strong> (U3) outside London, after the 3.5% pay award from 1 September 2026. In Inner
        London the same scale runs from {gbp(inner.M1, 0)} to {gbp(inner.U3, 0)}.
      </p>

      <div className="prose">
        <h2>Teacher pay scales 2026/27 by pay area</h2>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Point</th>
                {TEACHER_AREAS.map((a) => (
                  <th key={a.key}>{a.label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {TEACHER_POINTS.map((p) => (
                <tr key={p}>
                  <td>{p}</td>
                  {TEACHER_AREAS.map((a) => (
                    <td key={a.key}>{gbp(TEACHER_PAY[a.key][p], 0)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="muted">Annual salaries from 1 September 2026. M1 to M6 is the main pay range; U1 to U3 is the upper pay range.</p>

        <h2>Monthly take-home pay on each point</h2>
        <p>
          These figures take off Income Tax, National Insurance and the Teachers&apos; Pension contribution for each salary,
          with no student loan. Teachers&apos; Pension is a net pay scheme, so contributions come off before Income Tax.
        </p>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Point</th>
                {TEACHER_AREAS.map((a) => (
                  <th key={a.key}>{a.label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {TEACHER_POINTS.map((p) => (
                <tr key={p}>
                  <td>{p}</td>
                  {TEACHER_AREAS.map((a) => (
                    <td key={a.key}>{gbp(teacherTakeHome(TEACHER_PAY[a.key][p]).takeHome / 12)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2>How teachers move up the pay scales</h2>
        <p>
          New teachers start on M1. On the main pay range you usually move up one point a year, based on your annual
          performance review, so it takes about five years to reach M6 ({gbp(eng.M6, 0)} outside London).
        </p>
        <p>
          The upper pay range is not automatic. From M6 you apply to your school to be paid on U1, and the school assesses
          you against the criteria in the School Teachers&apos; Pay and Conditions Document. Moving from M6 to U1 adds{" "}
          {gbp(eng.U1 - eng.M6, 0)} a year outside London.
        </p>

        <h2>Teacher pay rises in 2026 and 2027</h2>
        <p>
          The government accepted the School Teachers&apos; Review Body&apos;s recommendation of a 3.5% rise for teachers
          in England from 1 September 2026, and a further 3% from 1 September 2027. In September 2026 the bottom of the
          unqualified teacher range outside London rose by 5%.
        </p>
        <p>
          At the top of the upper pay range outside London, {gbp(eng.U3, 0)} leaves about {gbp(u3.takeHome / 12)} a month
          after tax, NI and pension. To see your own figures with a student loan, part-time hours or Scottish tax, use the{" "}
          <Link href="/teacher-take-home-pay-calculator">teacher take home pay calculator</Link>. To compare a teaching job
          with an NHS role, see the <Link href="/nhs-pay-bands">NHS pay bands</Link>.
        </p>

        <h2>Frequently asked questions</h2>
        <Faqs faqs={faqs} />

        <p>
          These teacher pay scales cover state schools in England. Academies can set their own pay, although most follow
          the national scales, and Scotland, Wales and Northern Ireland have separate teacher pay scales.
        </p>
      </div>
    </>
  );
}
