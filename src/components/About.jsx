import { about, education } from '../data/portfolioData'

export default function About() {
  return (
    <section id="about" style={{ padding: '96px 0', background: 'var(--navy-mid)', borderTop: '1px solid var(--navy-line)', borderBottom: '1px solid var(--navy-line)' }}>
      <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 28px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 72, alignItems: 'start' }} className="about-grid">

          {/* Left — narrative */}
          <div className="reveal">
            <div className="section-label">Professional Profile</div>
            <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(1.7rem,3.5vw,2.4rem)', fontWeight: 700, color: 'var(--ivory)', lineHeight: 1.2, marginBottom: 24 }}>
              Building Reliable IT Infrastructure
            </h2>
            <div style={{ fontSize: '0.97rem', color: 'var(--body-text)', lineHeight: 1.85 }}>
              {about.paragraphs.map((p, i) => (
                <p key={i} style={{ marginBottom: i < about.paragraphs.length - 1 ? 18 : 0 }}>{p}</p>
              ))}
            </div>

            {/* Pull quote */}
            <blockquote style={{
              fontFamily: 'var(--serif)', fontSize: '1.05rem', color: 'var(--ivory-dim)',
              fontStyle: 'italic', borderLeft: '3px solid var(--amber)', paddingLeft: 20,
              margin: '28px 0', lineHeight: 1.7,
            }}>
              {about.quote}
            </blockquote>

            {/* Strengths grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 8 }}>
              {about.strengths.map((s) => (
                <div
                  key={s}
                  style={{
                    display: 'flex', alignItems: 'flex-start', gap: 10,
                    fontSize: '0.87rem', color: 'var(--ivory-dim)',
                    background: 'var(--navy-card)', border: '1px solid var(--navy-line)',
                    borderRadius: 'var(--radius)', padding: '14px 16px',
                    transition: 'border-color 0.28s',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--amber-dim)'}
                  onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--navy-line)'}
                >
                  <span style={{ color: 'var(--amber)', marginTop: 2, flexShrink: 0, fontSize: '0.75rem' }}>◈</span>
                  {s}
                </div>
              ))}
            </div>
          </div>

          {/* Right — education */}
          <div className="reveal reveal-d2">
            <div className="section-label">Education</div>
            <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(1.7rem,3.5vw,2.4rem)', fontWeight: 700, color: 'var(--ivory)', lineHeight: 1.2, marginBottom: 8 }}>
              Academic Background
            </h2>
            <p style={{ fontSize: '0.95rem', color: 'var(--body-text)', marginBottom: 20, lineHeight: 1.75 }}>
              Formal training in Computer Engineering Technology, underpinning both technical depth and systematic thinking.
            </p>

            <EduBlock title="📚 Academic Credentials">
              {education.map((ed) => (
                <div key={ed.degree} style={{ padding: '16px 18px', borderBottom: '1px solid var(--navy-line)' }}>
                  <div style={{ fontSize: '0.9rem', color: 'var(--ivory)', fontWeight: 600, marginBottom: 2 }}>{ed.degree}</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--body-text)' }}>{ed.field}</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--body-text)' }}>{ed.institution}</div>
                  <div style={{ fontFamily: 'var(--mono)', fontSize: '0.68rem', color: 'var(--amber-dim)', marginTop: 4 }}>{ed.period}</div>
                </div>
              ))}
            </EduBlock>

            <EduBlock title="📊 Career Snapshot" style={{ marginTop: 16 }}>
              <div style={{ padding: '16px 18px', borderBottom: '1px solid var(--navy-line)' }}>
                <div style={{ fontSize: '0.9rem', color: 'var(--ivory)', fontWeight: 600, marginBottom: 2 }}>IT Support, Banking, Education, Tech</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--body-text)' }}>Multi-sector experience across 5 organisations</div>
              </div>
              <div style={{ padding: '16px 18px' }}>
                <div style={{ fontSize: '0.9rem', color: 'var(--ivory)', fontWeight: 600, marginBottom: 2 }}>Lagos State, Nigeria</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--body-text)' }}>📍 Open to remote &amp; hybrid opportunities</div>
              </div>
            </EduBlock>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  )
}

function EduBlock({ title, children, style }) {
  return (
    <div style={{ border: '1px solid var(--navy-line)', borderRadius: 'var(--radius)', overflow: 'hidden', ...style }}>
      <div style={{
        background: 'rgba(232,160,32,0.06)', borderBottom: '1px solid var(--navy-line)',
        padding: '12px 18px', fontFamily: 'var(--mono)', fontSize: '0.62rem',
        letterSpacing: '0.14em', color: 'var(--amber)', textTransform: 'uppercase',
      }}>
        {title}
      </div>
      {children}
    </div>
  )
}
