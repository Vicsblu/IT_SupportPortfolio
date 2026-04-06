import { certifications } from '../data/portfolioData'

export default function Certifications() {
  return (
    <section id="certifications" style={{ padding: '96px 0' }}>
      <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 28px' }}>
        <div className="reveal" style={{ marginBottom: 48 }}>
          <div className="section-label">Professional Development</div>
          <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(1.7rem,3.5vw,2.4rem)', fontWeight: 700, color: 'var(--ivory)', lineHeight: 1.2, marginBottom: 8 }}>
            Certifications &amp; Training
          </h2>
          <p style={{ fontSize: '0.95rem', color: 'var(--body-text)', maxWidth: 540, lineHeight: 1.75 }}>
            A commitment to continuous learning across IT infrastructure, development, data, and operational disciplines.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }} className="cert-grid">
          {certifications.map((cert, i) => (
            <CertCard key={cert.name} {...cert} delay={i % 3} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) { .cert-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 640px)  { .cert-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}

function CertCard({ icon, name, issuer, delay }) {
  return (
    <div
      className={`reveal card-hover reveal-d${delay + 1}`}
      style={{
        background: 'var(--navy-card)', border: '1px solid var(--navy-line)',
        borderRadius: 'var(--radius)', padding: '18px 20px',
        display: 'flex', gap: 14, alignItems: 'flex-start',
        transition: 'border-color 0.28s',
      }}
      onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--amber-dim)'}
      onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--navy-line)'}
    >
      <div style={{
        width: 36, height: 36, borderRadius: '50%',
        background: 'rgba(232,160,32,0.08)', border: '1px solid rgba(232,160,32,0.2)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '0.9rem', flexShrink: 0,
      }}>
        {icon}
      </div>
      <div>
        <div style={{ fontSize: '0.87rem', color: 'var(--ivory-dim)', fontWeight: 600, lineHeight: 1.3, marginBottom: 3 }}>{name}</div>
        <div style={{ fontFamily: 'var(--mono)', fontSize: '0.63rem', color: 'var(--slate-lt)', letterSpacing: '0.06em' }}>{issuer}</div>
      </div>
    </div>
  )
}
