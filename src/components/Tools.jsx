import { tools } from '../data/portfolioData'

export default function Tools() {
  return (
    <section id="tools" style={{ padding: '96px 0' }}>
      <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 28px' }}>
        <div className="reveal" style={{ marginBottom: 48 }}>
          <div className="section-label">Technology Stack</div>
          <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(1.7rem,3.5vw,2.4rem)', fontWeight: 700, color: 'var(--ivory)', lineHeight: 1.2, marginBottom: 8 }}>
            Tools &amp; Technologies
          </h2>
          <p style={{ fontSize: '0.95rem', color: 'var(--body-text)', maxWidth: 540, lineHeight: 1.75 }}>
            Platforms and tools actively used across IT operations, banking, productivity, and system management workflows.
          </p>
        </div>

        <div className="reveal reveal-d1 tools-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12 }}>
          {tools.map((t) => (
            <div
              key={t.name}
              style={{
                background: 'var(--navy-card)', border: '1px solid var(--navy-line)',
                borderRadius: 'var(--radius)', padding: '18px 12px', textAlign: 'center',
                transition: 'border-color 0.28s, background 0.28s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--amber-dim)'; e.currentTarget.style.background = 'var(--navy-mid)' }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--navy-line)'; e.currentTarget.style.background = 'var(--navy-card)' }}
            >
              <div style={{ fontSize: '1.5rem', marginBottom: 8 }}>{t.icon}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--ivory-dim)', fontWeight: 500, lineHeight: 1.3 }}>{t.name}</div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: '0.58rem', color: 'var(--slate)', letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: 3 }}>{t.cat}</div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) { .tools-grid { grid-template-columns: repeat(4, 1fr) !important; } }
        @media (max-width: 768px)  { .tools-grid { grid-template-columns: repeat(3, 1fr) !important; } }
        @media (max-width: 480px)  { .tools-grid { grid-template-columns: repeat(2, 1fr) !important; } }
      `}</style>
    </section>
  )
}
