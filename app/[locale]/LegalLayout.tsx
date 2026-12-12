import Link from 'next/link';
import type { ReactNode } from 'react';
import '../swaqar.css';

// Shared shell for the English-only legal pages (/legal, /terms). Mirrors the visual pattern of
// privacy/page.tsx (sticky parchment nav, numbered serif sections, navy governance note, slim
// footer) so the three legal pages read as one set. Body text stays English in every locale,
// same rule as the Privacy Policy: legal wording is not machine- or ad-hoc translated.

export type LegalSection = { num: string; title: string; body: ReactNode };

export const legalP: React.CSSProperties = { fontSize: '.92rem', lineHeight: 1.85, color: 'var(--body)', textAlign: 'justify', margin: '0 0 12px' };
export const legalUl: React.CSSProperties = { fontSize: '.92rem', lineHeight: 1.85, color: 'var(--body)', margin: '0 0 12px', paddingInlineStart: '20px' };

export default function LegalLayout({
  locale,
  eyebrow,
  title,
  meta,
  intro,
  sections,
  note,
  children,
}: {
  locale: string;
  eyebrow: string;
  title: string;
  meta: string;
  intro: ReactNode;
  sections: LegalSection[];
  note?: { tag: string; body: ReactNode };
  children?: ReactNode;
}) {
  const footLink = (href: string, label: string, active: boolean) => (
    <Link href={href} style={{ fontSize: '.62rem', letterSpacing: '.1em', color: active ? 'var(--gold)' : 'rgba(255,255,255,.4)', textDecoration: 'none' }}>{label}</Link>
  );
  return (
    // English body on /ar too: force LTR + the Latin faces (html[lang="ar"] swaps --serif/--sans
    // to the Arabic face, and html[dir="rtl"] nav reverses the bar).
    <div dir="ltr" lang="en" style={{ ['--serif' as string]: "'Playfair Display',Georgia,serif", ['--sans' as string]: "'DM Sans',system-ui,sans-serif", fontFamily: 'var(--sans)', textAlign: 'left' } as React.CSSProperties}>
      <nav id="nav" style={{ flexDirection: 'row', position: 'sticky', top: 0, zIndex: 1000, background: 'var(--parchment)', borderBottom: '1px solid var(--rule)', padding: '0 clamp(20px,5vw,60px)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '72px' }}>
        <Link className="nav-brand" href={`/${locale}`}>
          <div className="nav-text">
            <span className="nav-name">SWAQAR</span>
            <span className="nav-sub">Trade · Corridors of Trust</span>
          </div>
        </Link>
        <Link href={`/${locale}`} style={{ fontSize: '.66rem', letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--muted)', fontFamily: 'var(--sans)', textDecoration: 'none' }}>← Return to Site</Link>
      </nav>

      <main style={{ background: 'var(--parchment)', minHeight: '100vh', padding: '80px 0 120px' }}>
        <div className="wrap" style={{ maxWidth: '860px', margin: '0 auto', padding: '0 clamp(20px,5vw,60px)' }}>
          <div style={{ marginBottom: '48px' }}>
            <div style={{ fontSize: '.56rem', letterSpacing: '.36em', textTransform: 'uppercase', color: 'var(--ink)', fontWeight: 600, marginBottom: '16px' }}>{eyebrow}</div>
            <h1 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(28px,3.2vw,48px)', fontWeight: 700, color: 'var(--ink)', lineHeight: 1.1, marginBottom: '16px' }}>{title}</h1>
            <p style={{ fontSize: '.9rem', color: 'var(--muted)', lineHeight: 1.7, textAlign: 'left' }}>{meta}</p>
            <div style={{ height: '2px', background: 'linear-gradient(to right, var(--gold), transparent)', marginTop: '24px', width: '120px' }}></div>
          </div>

          <div style={{ padding: '20px 24px', background: 'var(--stone)', borderLeft: '3px solid var(--gold)', marginBottom: '48px', fontSize: '.85rem', lineHeight: 1.75, color: 'var(--body)' }}>{intro}</div>

          {children}

          {sections.map(({ num, title: h, body }) => (
            <div key={num} id={`s${num}`} style={{ marginBottom: '40px', paddingBottom: '40px', borderBottom: '1px solid var(--rule)', scrollMarginTop: '96px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '20px', marginBottom: '12px' }}>
                <span style={{ fontFamily: 'var(--serif)', fontSize: '1rem', color: 'var(--ink)', opacity: .7, flexShrink: 0, marginTop: '3px' }}>{num}</span>
                <h2 style={{ fontFamily: 'var(--serif)', fontSize: '1.25rem', fontWeight: 700, color: 'var(--ink)', margin: 0 }}>{h}</h2>
              </div>
              <div style={{ paddingLeft: '36px' }}>{body}</div>
            </div>
          ))}

          {note && (
            <div style={{ marginTop: '48px', padding: '24px 28px', background: 'var(--ink)', borderTop: '3px solid var(--gold)' }}>
              <div style={{ fontSize: '.54rem', letterSpacing: '.28em', textTransform: 'uppercase', color: 'var(--gold)', fontWeight: 600, marginBottom: '10px' }}>{note.tag}</div>
              <div style={{ fontSize: '.82rem', lineHeight: 1.75, color: 'rgba(255,255,255,.7)' }}>{note.body}</div>
            </div>
          )}
        </div>
      </main>

      <footer style={{ background: 'var(--ink-deep)', borderTop: '1px solid rgba(184,146,58,.18)', padding: '32px 0' }}>
        <div className="wrap" style={{ maxWidth: '860px', margin: '0 auto', padding: '0 clamp(20px,5vw,60px)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <span style={{ fontSize: '.62rem', letterSpacing: '.1em', color: 'rgba(255,255,255,.4)' }}>© {new Date().getFullYear()} SWAQAR Group Limited · All rights reserved</span>
          <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
            {footLink(`/${locale}`, 'Home', false)}
            {footLink(`/${locale}/legal`, 'Legal Notice', title === 'Legal Notice')}
            {footLink(`/${locale}/terms`, 'Terms of Use', title === 'Terms of Use')}
            {footLink(`/${locale}/privacy`, 'Privacy Policy', false)}
          </div>
        </div>
      </footer>
    </div>
  );
}
