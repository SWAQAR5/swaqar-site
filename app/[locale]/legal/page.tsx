import Link from 'next/link';
import type { Metadata } from 'next';
import { routing, type AppLocale } from '@/i18n/routing';
import { buildMetadata } from '@/lib/seo';
import { t, tx } from '@/lib/translations';
import LegalLayout, { legalP, legalUl } from '../LegalLayout';

// Legal Notice (company identification). Facts are taken verbatim from the CFCE Limbe
// Attestations of Business Creation supplied by the owner. Written to meet the operator-
// identification duty in Cameroon Law No. 2010/021 on electronic commerce (s.30: name/company
// name, establishment address, email, telephone, registration number) and the OHADA rule that
// company name, registered office and RCCM number appear on documents addressed to third parties.
// English-only in every locale (see LegalLayout). Version 0.9 — pending counsel review.

function toAppLocale(locale: string): AppLocale {
  return (routing.locales as readonly string[]).includes(locale) ? (locale as AppLocale) : routing.defaultLocale;
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = toAppLocale((await params).locale);
  return buildMetadata({
    locale,
    path: '/legal',
    title: 'Legal Notice — SWAQAR Trade',
    description: 'Company identification for swaqar.com: SWAQAR Trade Limited and SWAQAR Group Limited, Buea, Republic of Cameroon.',
  });
}

const ENTITIES = [
  { name: 'SWAQAR Trade Limited', role: 'Website operator · Trade Coordination Layer', regNo: 'TPI/RC/BUA/2026/B/0319', niu: 'M102619038704A', date: '16 October 2026', attestation: '2026/8752B/ACE/APME/Cfce-Lbe/CC', acts: t.registration.tradeActivities.en },
  { name: 'SWAQAR Group Limited', role: 'Parent company · Data controller', regNo: 'TPI/RC/BUA/2026/B/0267', niu: 'M082618918131P', date: '28 August 2026', attestation: '2026/8624B/ACE/APME/Cfce-Lbe/CC', acts: t.registration.groupActivities.en },
];

export default async function LegalNotice({ params }: { params: Promise<{ locale: string }> }) {
  const locale = toAppLocale((await params).locale);
  const a = (href: string, label: string) => <Link href={href} style={{ color: 'var(--ink)', textDecoration: 'underline', textDecorationColor: 'var(--gold)' }}>{label}</Link>;
  return (
    <LegalLayout
      locale={locale}
      eyebrow="Legal · Company Information"
      title="Legal Notice"
      meta="SWAQAR Group Limited · Version 0.9 · Last updated: 11 December 2026 · Under legal review"
      intro={<>This Legal Notice identifies the companies responsible for <strong>swaqar.com</strong>. Use of this website is governed by the {a(`/${locale}/terms`, 'Terms of Use')}; personal data is handled under the {a(`/${locale}/privacy`, 'Privacy Policy')}.</>}
      sections={[
        {
          num: '01',
          title: 'Website Operator',
          body: <>
            <p style={legalP}>swaqar.com is published and operated by <strong>SWAQAR Trade Limited</strong>, a company incorporated in the Republic of Cameroon, Business Registration No. TPI/RC/BUA/2026/B/0319, Taxpayer No. (NIU) M102619038704A, with its registered office at Vasingi Quarters, Buea, South West Region, Republic of Cameroon.</p>
            <p style={legalP}>Email: <a href="mailto:support@swaqar.com" style={{ color: 'var(--ink)' }}>support@swaqar.com</a> · Website: swaqar.com</p>
          </>,
        },
        {
          num: '02',
          title: 'Parent Company',
          body: <p style={legalP}>SWAQAR Trade Limited is part of <strong>SWAQAR Group Limited</strong>, a company incorporated in the Republic of Cameroon, Business Registration No. TPI/RC/BUA/2026/B/0267, Taxpayer No. (NIU) M082618918131P, with its registered office at Vasingi Quarters, Buea, Republic of Cameroon. SWAQAR Group Limited is the data controller for personal data collected through this website.</p>,
        },
        {
          num: '03',
          title: 'Registration Authority',
          body: <>
            <p style={legalP}>Both companies hold an Attestation of Business Creation issued by the Enterprise Creation Procedure Centre for the South West, Limbe (Centre de Formalités de Création d’Entreprise — CFCE), under the Small and Medium-Sized Enterprises Promotion Agency (Agence de Promotion des Petites et Moyennes Entreprises — APME):</p>
            <ul style={legalUl}>
              <li>SWAQAR Group Limited — Attestation No. 2026/8624B/ACE/APME/Cfce-Lbe/CC, issued 28 August 2026.</li>
              <li>SWAQAR Trade Limited — Attestation No. 2026/8752B/ACE/APME/Cfce-Lbe/CC, issued 16 October 2026.</li>
            </ul>
            <p style={legalP}>Tax regime: Impôt Général Synthétique.</p>
          </>,
        },
        {
          num: '04',
          title: 'Operating Status',
          body: <p style={legalP}>{tx(t.banner, 'en')} Incorporation does not alter SWAQAR’s Phase I status: no corridor is operationally active, and nothing on this website should be read as a statement that SWAQAR is currently providing coordination services, holds any licence, or has activated any corridor or partnership.</p>,
        },
        {
          num: '05',
          title: 'Website Hosting',
          body: <p style={legalP}>This website is hosted by Vercel Inc., 440 N Barranca Avenue #4133, Covina, California 91723, United States of America (vercel.com). Inquiry emails are delivered through Resend (resend.com), as described in the Privacy Policy.</p>,
        },
        {
          num: '06',
          title: 'Intellectual Property',
          body: <p style={legalP}>The names SWAQAR, SWAQAR Trade and SWAQAR Group, the SWAQAR emblem, the tagline “Corridors of Trust”, and the text, diagrams, images and design of this website are the property of SWAQAR Group Limited or are used with permission. They may not be reproduced, adapted or used to suggest an affiliation with SWAQAR without prior written consent. See section 9 of the {a(`/${locale}/terms#s09`, 'Terms of Use')}.</p>,
        },
        {
          num: '07',
          title: 'Contact',
          body: <p style={legalP}>For any question about this notice, contact SWAQAR Trade Limited at <a href="mailto:support@swaqar.com" style={{ color: 'var(--ink)' }}>support@swaqar.com</a> or by post at Vasingi Quarters, Buea, South West Region, Republic of Cameroon.</p>,
        },
      ]}
      note={{ tag: 'Governance Note', body: <>This Legal Notice is published under SWAQAR Group’s governance framework. Registration details are reproduced from the companies’ CFCE Limbe attestations. This version is under review by legal counsel and may be updated.</> }}
    >
      <div className="id-grid reg-grid reg-stack" style={{ marginTop: 0, marginBottom: '56px' }}>
        {ENTITIES.map((e) => (
          <div className="id-col id-col-yes" key={e.name}>
            <div className="id-col-head">{e.role}</div>
            <div className="reg-name">{e.name}</div>
            <dl className="reg-facts">
              <div className="reg-fact"><dt>Business Registration No.</dt><dd className="reg-id">{e.regNo}</dd></div>
              <div className="reg-fact"><dt>Taxpayer No. (NIU)</dt><dd className="reg-id">{e.niu}</dd></div>
              <div className="reg-fact"><dt>Registered</dt><dd>{e.date}</dd></div>
              <div className="reg-fact"><dt>Attestation</dt><dd className="reg-id">{e.attestation}</dd></div>
              <div className="reg-fact"><dt>Registered Office</dt><dd>Vasingi Quarters, Buea, Cameroon</dd></div>
              <div className="reg-fact"><dt>Main Activities</dt><dd>{e.acts}</dd></div>
            </dl>
          </div>
        ))}
      </div>
    </LegalLayout>
  );
}
