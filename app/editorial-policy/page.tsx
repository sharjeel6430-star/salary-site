import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { AUTHOR, CONTACT_EMAIL, ORG_ID, PERSON_ID, SITE_NAME, SITE_URL } from "@/lib/site";
import { LAST_REVIEWED, LAST_REVIEWED_ISO } from "@/lib/sources";

export const metadata: Metadata = {
  title: { absolute: "Editorial Policy: How We Write and Check Our Figures" },
  description: `How ${SITE_NAME} writes, sources and checks its figures, how guest articles and advertising are handled, and how to report a mistake.`,
  alternates: { canonical: "/editorial-policy" },
};

export default function EditorialPolicy() {
  return (
    <div className="prose">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          url: `${SITE_URL}/editorial-policy`,
          name: "Editorial policy",
          publisher: { "@id": ORG_ID },
          author: { "@id": PERSON_ID },
          dateModified: LAST_REVIEWED_ISO,
        }}
      />
      <h1>Editorial policy</h1>
      <p className="byline">
        By <Link href={AUTHOR.path}>{AUTHOR.name}</Link> · Last reviewed <time dateTime={LAST_REVIEWED_ISO}>{LAST_REVIEWED}</time>
      </p>
      <p className="lead">
        This editorial policy explains who writes {SITE_NAME}, where every figure comes from, how each page is checked before
        it goes live, and what we do when something is wrong. It applies to every calculator, guide and data page on the site.
      </p>

      <h2>Who writes and edits the site</h2>
      <p>
        Every calculator and guide is written, edited and checked by {AUTHOR.name}, the {AUTHOR.jobTitle.toLowerCase()}. There is
        no separate writing team and no unsigned content. Each page names its author and the date it was last reviewed. The{" "}
        <Link href={AUTHOR.path}>author page</Link> says what he covers and how to contact him.
      </p>

      <h2>Where our figures come from</h2>
      <p>
        We only use figures published by the body that sets them: HMRC and GOV.UK for Income Tax, National Insurance, student
        loans and pensions, the NHS Staff Council and the Department for Education for public sector pay, and the Office for
        National Statistics for earnings data. We do not copy figures from other calculators. Each page lists the sources it
        uses at the bottom, and the <Link href="/methodology">methodology page</Link> shows the calculation steps.
      </p>

      <h2>How we check a page before it goes live</h2>
      <ul>
        <li>The rates on the page are compared with the official source, and the date of that check is shown.</li>
        <li>The calculation is tested against worked examples taken from the official guidance.</li>
        <li>Every change to the site must pass those automated tests before it is published.</li>
      </ul>

      <h2>When we update</h2>
      <p>
        All tax figures are updated on 6 April each year and after each Budget. Pay scales and minimum wage rates are updated
        once the official figures are confirmed. The date at the top of a page is the date it was last reviewed against the
        sources, not the date it was first published.
      </p>

      <h2>Corrections</h2>
      <p>
        If a figure is wrong we fix it, and we list the change with its date in the corrections log on the{" "}
        <Link href="/methodology#corrections">methodology page</Link>. To report a mistake, email{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or use the <Link href="/contact">contact page</Link>. We read every
        report and reply to those that need an answer.
      </p>

      <h2>Advertising and independence</h2>
      <p>
        {SITE_NAME} is funded by advertising, which keeps the calculators free. Advertisers have no say in what we publish, and
        we do not take payment for a favourable mention of any product. We are not affiliated with HMRC, the UK Government, the
        NHS or any employer.
      </p>

      <h2>Guest contributions</h2>
      <p>
        A guest article is clearly labelled with the name of its author and the date its figures were checked. We edit guest
        articles for accuracy and check their figures against official sources before publishing, but the opinions stay the
        author&apos;s.
      </p>

      <h2>Not financial advice</h2>
      <p>
        Our results are estimates for guidance. They are not financial, tax or legal advice. For your own tax position, check
        with HMRC or a qualified adviser. This editorial policy is reviewed whenever the way we work changes.
      </p>
    </div>
  );
}
