import Link from 'next/link';
import type { Metadata } from 'next';
import { routing, type AppLocale } from '@/i18n/routing';
import { buildMetadata } from '@/lib/seo';
import LegalLayout, { legalP, legalUl } from '../LegalLayout';

// Website Terms of Use — Version 0.9, DRAFT pending counsel review (owner instruction:
// publish, then have the lawyer review and suggest changes). Scope is the website only:
// SWAQAR offers no online service, account or transaction, so these are website terms, not
// service terms; any engagement is governed by a separate written agreement.
// Clause set modelled on institutional / B2B trade-information sites (information-only,
// no-offer, inquiry-creates-no-obligation, institutional-audience, sanctions, as-is,
// limitation of liability), aligned with the site's locked non-custodial category language
// (footer.legal in lib/translations.ts). Governing law: Cameroon + OHADA, courts of Buea —
// arbitration (e.g. CCJA) flagged for counsel. English-only in every locale (see LegalLayout).

function toAppLocale(locale: string): AppLocale {
  return (routing.locales as readonly string[]).includes(locale) ? (locale as AppLocale) : routing.defaultLocale;
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = toAppLocale((await params).locale);
  return buildMetadata({
    locale,
    path: '/terms',
    title: 'Terms of Use — SWAQAR Trade',
    description: 'Terms governing use of the SWAQAR Trade institutional website, swaqar.com.',
  });
}

function P({ children }: { children: React.ReactNode }) {
  return <p style={legalP}>{children}</p>;
}

export default async function TermsOfUse({ params }: { params: Promise<{ locale: string }> }) {
  const locale = toAppLocale((await params).locale);
  const a = (href: string, label: string) => <Link href={href} style={{ color: 'var(--ink)', textDecoration: 'underline', textDecorationColor: 'var(--gold)' }}>{label}</Link>;
  return (
    <LegalLayout
      locale={locale}
      eyebrow="Legal · Website Terms"
      title="Terms of Use"
      meta="SWAQAR Trade Limited · Version 0.9 · Effective: 11 December 2026 · Under legal review"
      intro={<>These Terms of Use govern your access to and use of <strong>swaqar.com</strong> (the “Website”), operated by SWAQAR Trade Limited, part of SWAQAR Group Limited (together, “SWAQAR”, “we”, “us”). Company details are set out in the {a(`/${locale}/legal`, 'Legal Notice')}. By using the Website you agree to these Terms. If you do not agree, please do not use the Website.</>}
      sections={[
        {
          num: '01',
          title: 'Scope of These Terms',
          body: <>
            <P>These Terms apply only to the Website and its content. The Website does not offer accounts, transactions, payments or any online service.</P>
            <P>Any engagement between SWAQAR and an institution — including any coordination, verification or governance work — will be governed exclusively by a separate written agreement signed by authorised representatives of both parties. In the event of any conflict, that agreement prevails over these Terms.</P>
          </>,
        },
        {
          num: '02',
          title: 'Institutional Audience',
          body: <>
            <P>The Website is intended for institutional audiences — governments and public bodies, development finance institutions, banks, licensed operators, corporates and their professional advisers — acting in a professional capacity. It is not directed at consumers.</P>
            <P>The Website is not directed at any person in any jurisdiction where its publication or availability would be contrary to local law or regulation. You are responsible for ensuring that your access to and use of the Website complies with the laws that apply to you.</P>
          </>,
        },
        {
          num: '03',
          title: 'Information Only — No Offer or Advice',
          body: <>
            <P>All content on the Website is provided for general institutional information only. Nothing on the Website constitutes, or should be relied upon as:</P>
            <ul style={legalUl}>
              <li>an offer, invitation or solicitation to enter into any transaction, agreement or engagement;</li>
              <li>an offer to sell or a solicitation to buy any security, financial instrument, goods or services;</li>
              <li>investment, financial, legal, tax, customs, regulatory or other professional advice; or</li>
              <li>a recommendation or endorsement of any counterparty, corridor, commodity or market.</li>
            </ul>
            <P>You should obtain independent professional advice before making any decision based on information found on the Website.</P>
          </>,
        },
        {
          num: '04',
          title: 'What SWAQAR Does Not Do',
          body: <>
            <P>SWAQAR Trade is a governance-led, non-custodial Trade Coordination Layer. SWAQAR does not:</P>
            <ul style={legalUl}>
              <li>custody, receive, hold or transmit funds or payments on behalf of any party;</li>
              <li>hold title to goods, own cargo or operate logistics assets;</li>
              <li>act as a broker, trader, commercial agent, guarantor or party to any trade transaction it coordinates; or</li>
              <li>replace regulated financial, banking, insurance, customs, inspection or logistics operators.</li>
            </ul>
            <P>Any statement to the contrary made by a third party claiming to act for SWAQAR is unauthorised. Please report it to support@swaqar.com.</P>
          </>,
        },
        {
          num: '05',
          title: 'Phase I Status and Forward-Looking Statements',
          body: <>
            <P>SWAQAR is in Phase I — Foundation Stage and is not yet operationally active. No corridor is operationally active. Corridors, nodes, diagrams, the Four-Gate Model, Strategic Arms and partner categories described on the Website illustrate SWAQAR’s intended governance architecture and are labelled as candidate, pilot or in preparation where applicable. Activation of any corridor is subject to counsel-validated legal, regulatory and governance review.</P>
            <P>Statements about SWAQAR’s plans, mission, vision or expected development are forward-looking. They reflect current intentions only, involve uncertainties, and are not promises or guarantees of future activity or results.</P>
          </>,
        },
        {
          num: '06',
          title: 'Institutional Inquiries',
          body: <>
            <P>If you submit an inquiry through the Website, you confirm that you are authorised to do so on behalf of the institution named, and that the information you provide is accurate and not misleading.</P>
            <P>Submitting an inquiry does not create any client, partnership, agency, fiduciary or contractual relationship, and does not oblige SWAQAR to respond, review, negotiate, make an offer or enter into any engagement. SWAQAR may decline any inquiry at its discretion, including on the basis of its counterparty eligibility, verification and governance criteria. The automated acknowledgement email confirms receipt only.</P>
            <P>Please do not send confidential, commercially sensitive or personal identification documents through the Website. Personal data you submit is processed as described in the {a(`/${locale}/privacy`, 'Privacy Policy')}.</P>
          </>,
        },
        {
          num: '07',
          title: 'Sanctions and Compliance',
          body: <P>You may not use the Website or submit an inquiry if you, or the institution you represent, are the subject or target of sanctions administered by the United Nations, the African Union, the European Union, the United Kingdom, the United States or any other applicable authority, or are located in or acting on behalf of a person in a comprehensively sanctioned jurisdiction. SWAQAR applies verification, anti-money-laundering and counter-terrorist-financing standards consistent with FATF recommendations to any prospective engagement and may refuse or end contact with any party that does not meet them.</P>,
        },
        {
          num: '08',
          title: 'Acceptable Use',
          body: <>
            <P>You agree not to:</P>
            <ul style={legalUl}>
              <li>use the Website for any unlawful, fraudulent or misleading purpose, including impersonating SWAQAR, its personnel or any institution;</li>
              <li>submit false inquiries, spam, malicious code or content that infringes the rights of others;</li>
              <li>attempt to gain unauthorised access to, interfere with, overload or disrupt the Website, its hosting or related systems; or</li>
              <li>scrape, harvest or systematically extract content or data from the Website by automated means without our prior written consent.</li>
            </ul>
          </>,
        },
        {
          num: '09',
          title: 'Intellectual Property',
          body: <>
            <P>The Website and its content — including the names SWAQAR, SWAQAR Trade and SWAQAR Group, the SWAQAR emblem, the tagline “Corridors of Trust”, text, diagrams, images and design — are owned by or licensed to SWAQAR Group Limited and are protected by applicable intellectual property laws.</P>
            <P>You may view and print pages for your institution’s internal, non-commercial reference, provided you do not alter them and keep all notices intact. Any other reproduction, distribution, adaptation or use, including any use suggesting an affiliation with or endorsement by SWAQAR, requires our prior written consent.</P>
          </>,
        },
        {
          num: '10',
          title: 'Third-Party Links and Services',
          body: <P>The Website may link to third-party websites or rely on third-party services (such as hosting and email delivery). SWAQAR does not control and is not responsible for third-party content, availability or practices. A link does not imply endorsement.</P>,
        },
        {
          num: '11',
          title: 'No Warranty',
          body: <P>The Website is provided “as is” and “as available”. While we aim to keep it accurate and current, to the fullest extent permitted by law SWAQAR makes no representation or warranty, express or implied, that the Website or its content is accurate, complete, current, uninterrupted, secure or free of errors or harmful components. Content may be changed or removed at any time without notice.</P>,
        },
        {
          num: '12',
          title: 'Limitation of Liability',
          body: <>
            <P>To the fullest extent permitted by applicable law, SWAQAR and its directors, officers, employees and advisers will not be liable for any loss or damage — whether direct, indirect, incidental or consequential, including loss of profit, business, opportunity, data or goodwill — arising out of or in connection with your access to, use of, or reliance on the Website or its content, or any inability to use it.</P>
            <P>Nothing in these Terms excludes or limits liability that cannot be excluded or limited under applicable law, including liability for fraud or wilful misconduct.</P>
          </>,
        },
        {
          num: '13',
          title: 'Indemnity',
          body: <P>You agree to indemnify SWAQAR against any claims, losses and reasonable costs arising from your breach of these Terms or your misuse of the Website, to the extent permitted by applicable law.</P>,
        },
        {
          num: '14',
          title: 'Changes to These Terms',
          body: <P>We may update these Terms from time to time. The version and effective date at the top of this page will be updated when we do. The Terms in force at the time you use the Website apply to that use.</P>,
        },
        {
          num: '15',
          title: 'Governing Law and Disputes',
          body: <>
            <P>These Terms and any dispute or claim arising out of or in connection with them or the Website are governed by the laws of the Republic of Cameroon, including the applicable Uniform Acts of the Organisation for the Harmonisation of Business Law in Africa (OHADA).</P>
            <P>The parties will first seek to resolve any dispute amicably by written notice to support@swaqar.com. If the dispute is not resolved within thirty (30) days of that notice, it will be submitted to the competent courts of Buea, Republic of Cameroon, without prejudice to any mandatory rules of law that apply.</P>
          </>,
        },
        {
          num: '16',
          title: 'General',
          body: <>
            <P>If any provision of these Terms is found invalid or unenforceable, the remaining provisions remain in full force. A failure or delay by SWAQAR in enforcing any provision is not a waiver of it. These Terms, together with the Privacy Policy and the Legal Notice, are the entire terms governing use of the Website.</P>
            <P>These Terms are written in English. Where the Website displays content in Arabic, French or Chinese, the English version of these Terms prevails in case of any inconsistency.</P>
          </>,
        },
        {
          num: '17',
          title: 'Contact',
          body: <P>Questions about these Terms may be sent to SWAQAR Trade Limited at <a href="mailto:support@swaqar.com" style={{ color: 'var(--ink)' }}>support@swaqar.com</a> or by post at Vasingi Quarters, Buea, South West Region, Republic of Cameroon.</P>,
        },
      ]}
      note={{ tag: 'Governance Note', body: <>These Terms are issued under SWAQAR Group’s governance framework. Version 0.9 is under review by legal counsel; a reviewed version will replace it. SWAQAR Group is currently in Phase I — Foundation Stage and is not yet operationally active.</> }}
    />
  );
}
