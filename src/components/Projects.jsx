import { projects } from '../data/portfolioData'

function StepLabel({ label }) {
  return (
    <span style={{
      fontFamily: 'var(--mono)', fontSize: '0.6rem', letterSpacing: '0.1em',
      color: 'var(--slate-lt)', background: 'rgba(255,255,255,0.04)',
      border: '1px solid var(--navy-line)', padding: '3px 7px', borderRadius: 2,
      whiteSpace: 'nowrap', marginTop: 2, flexShrink: 0,
    }}>
      {label}
    </span>
  )
}

function ProjectCard({ tag, title, summary, problem, action, result, delay }) {
  return (
    <div
      className={`reveal reveal-d${delay}`}
      style={{
        background: 'var(--navy-card)', border: '1px solid var(--navy-line)',
        borderRadius: 'var(--radius)', overflow: 'hidden',
        transition: 'border-color 0.28s, transform 0.28s',
        display: 'flex', flexDirection: 'column',
      }}
      onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--amber-dim)'; e.currentTarget.style.transform = 'translateY(-3px)' }}
      onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--navy-line)'; e.currentTarget.style.transform = 'none' }}
    >
      {/* Top */}
      <div style={{ padding: '20px 22px 16px', borderBottom: '1px solid var(--navy-line)' }}>
        <div style={{ fontFamily: 'var(--mono)', fontSize: '0.6rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--amber)', marginBottom: 10 }}>
          {tag}
        </div>
        <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--ivory)', marginBottom: 8 }}>{title}</div>
        <p style={{ fontSize: '0.84rem', color: 'var(--body-text)', lineHeight: 1.65 }}>{summary}</p>
      </div>

      {/* PAR steps */}
      <div style={{ padding: '16px 22px', flex: 1 }}>
        {[['Problem', problem], ['Action', action]].map(([lbl, text]) => (
          <div key={lbl} style={{ display: 'flex', gap: 12, marginBottom: 12, alignItems: 'flex-start' }}>
            <StepLabel label={lbl} />
            <span style={{ fontSize: '0.85rem', color: 'var(--body-text)', lineHeight: 1.6 }}>{text}</span>
          </div>
        ))}
      </div>

      {/* Result */}
      <div style={{
        margin: '0 22px 20px',
        background: 'rgba(232,160,32,0.05)', border: '1px solid rgba(232,160,32,0.15)',
        borderRadius: 2, padding: '12px 14px',
        fontFamily: 'var(--mono)', fontSize: '0.7rem', color: 'var(--amber-glow)', letterSpacing: '0.04em',
      }}>
        {result}
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" style={{ padding: '96px 0', background: 'var(--navy-mid)', borderTop: '1px solid var(--navy-line)', borderBottom: '1px solid var(--navy-line)' }}>
      <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 28px' }}>
        <div className="reveal" style={{ marginBottom: 48 }}>
          <div className="section-label">Demonstrated Impact</div>
          <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(1.7rem,3.5vw,2.4rem)', fontWeight: 700, color: 'var(--ivory)', lineHeight: 1.2, marginBottom: 8 }}>
            Case Studies
          </h2>
          <p style={{ fontSize: '0.95rem', color: 'var(--body-text)', maxWidth: 540, lineHeight: 1.75 }}>
            Real-world IT challenges resolved through structured diagnosis, systematic intervention, and measurable outcomes.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }} className="proj-grid">
          {projects.map((p, i) => <ProjectCard key={p.title} {...p} delay={i + 1} />)}
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) { .proj-grid { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 640px)  { .proj-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}
