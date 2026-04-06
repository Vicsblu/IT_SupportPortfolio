import { skillCategories, softSkills } from '../data/portfolioData'

function SkillCard({ icon, title, tags }) {
  return (
    <div
      style={{
        background: 'var(--navy-card)', border: '1px solid var(--navy-line)',
        borderRadius: 'var(--radius)', overflow: 'hidden',
        transition: 'border-color 0.28s, transform 0.28s',
      }}
      onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--amber-dim)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
      onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--navy-line)'; e.currentTarget.style.transform = 'none' }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '14px 18px', borderBottom: '1px solid var(--navy-line)', background: 'rgba(232,160,32,0.03)' }}>
        <span>{icon}</span>
        <span style={{ fontFamily: 'var(--mono)', fontSize: '0.65rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--amber)' }}>{title}</span>
      </div>
      <div style={{ padding: '16px 18px', display: 'flex', flexWrap: 'wrap', gap: 7 }}>
        {tags.map((tag) => (
          <span
            key={tag}
            style={{
              fontFamily: 'var(--mono)', fontSize: '0.67rem', color: 'var(--ivory-dim)',
              background: 'rgba(255,255,255,0.04)', border: '1px solid var(--navy-line)',
              borderRadius: 2, padding: '5px 10px', letterSpacing: '0.04em',
              transition: 'border-color 0.2s, color 0.2s, background 0.2s',
              cursor: 'default',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--amber-dim)'; e.currentTarget.style.color = 'var(--amber-glow)'; e.currentTarget.style.background = 'rgba(232,160,32,0.05)' }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--navy-line)'; e.currentTarget.style.color = 'var(--ivory-dim)'; e.currentTarget.style.background = 'rgba(255,255,255,0.04)' }}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" style={{ padding: '96px 0' }}>
      <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 28px' }}>
        <div className="reveal" style={{ marginBottom: 48 }}>
          <div className="section-label">Technical Competencies</div>
          <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(1.7rem,3.5vw,2.4rem)', fontWeight: 700, color: 'var(--ivory)', lineHeight: 1.2, marginBottom: 8 }}>
            Skills &amp; Technologies
          </h2>
          <p style={{ fontSize: '0.95rem', color: 'var(--body-text)', maxWidth: 540, lineHeight: 1.75 }}>
            A broad technical toolkit built through real-world deployment across IT support, banking systems, and network operations.
          </p>
        </div>

        {/* Skill category grid */}
        <div className="reveal reveal-d1 skills-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
          {skillCategories.map((cat) => <SkillCard key={cat.title} {...cat} />)}
        </div>

        {/* Soft skills */}
        <div style={{ marginTop: 48 }} className="reveal reveal-d3">
          <div className="section-label">Core Competencies</div>
          <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.1rem', color: 'var(--ivory)', marginBottom: 16 }}>Soft Skills</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }} className="soft-grid">
            {softSkills.map((s) => (
              <div
                key={s.name}
                style={{
                  background: 'var(--navy-card)', border: '1px solid var(--navy-line)',
                  borderRadius: 'var(--radius)', padding: '20px 16px', textAlign: 'center',
                  transition: 'border-color 0.28s',
                }}
                onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--amber-dim)'}
                onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--navy-line)'}
              >
                <div style={{ fontSize: '1.3rem', marginBottom: 8 }}>{s.icon}</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--ivory-dim)', fontWeight: 500 }}>{s.name}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) { .skills-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 640px)  { .skills-grid { grid-template-columns: 1fr !important; } .soft-grid { grid-template-columns: repeat(2, 1fr) !important; } }
      `}</style>
    </section>
  )
}
