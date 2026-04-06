import { experience } from '../data/portfolioData'

function TimelineCard({ role, org, period, active, points, index }) {
  return (
    <div className="reveal" style={{ position: 'relative', marginBottom: 40 }}>
      {/* Dot */}
      <div style={{
        position: 'absolute', left: -38, top: 6,
        width: 12, height: 12, borderRadius: '50%',
        background: active ? 'var(--amber)' : 'var(--navy)',
        border: '2px solid var(--amber)', zIndex: 2,
        boxShadow: active ? '0 0 10px rgba(232,160,32,0.4)' : 'none',
      }} />

      {/* Card */}
      <div
        style={{
          background: 'var(--navy-card)', border: '1px solid var(--navy-line)',
          borderRadius: 'var(--radius)', overflow: 'hidden',
          transition: 'border-color 0.28s',
        }}
        onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--amber-dim)'}
        onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--navy-line)'}
      >
        {/* Header */}
        <div style={{
          display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
          padding: '18px 22px 16px', borderBottom: '1px solid var(--navy-line)', gap: 16, flexWrap: 'wrap',
        }}>
          <div>
            <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--ivory)', marginBottom: 3 }}>{role}</div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: '0.7rem', color: 'var(--amber)', letterSpacing: '0.06em' }}>{org}</div>
          </div>
          <div style={{
            fontFamily: 'var(--mono)', fontSize: '0.65rem', color: 'var(--slate-lt)', letterSpacing: '0.08em',
            whiteSpace: 'nowrap', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--navy-line)',
            padding: '5px 12px', borderRadius: 2, flexShrink: 0,
          }}>
            {period}
          </div>
        </div>

        {/* Points */}
        <div style={{ padding: '16px 22px 18px' }}>
          <ul style={{ listStyle: 'none' }}>
            {points.map((pt, i) => (
              <li key={i} style={{ fontSize: '0.88rem', color: 'var(--body-text)', padding: '5px 0 5px 18px', position: 'relative', lineHeight: 1.65 }}>
                <span style={{ position: 'absolute', left: 0, top: 7, color: 'var(--amber-dim)', fontSize: '0.7rem' }}>▸</span>
                {pt}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default function ExperienceTimeline() {
  return (
    <section id="experience" style={{ padding: '96px 0', background: 'var(--navy-mid)', borderTop: '1px solid var(--navy-line)', borderBottom: '1px solid var(--navy-line)' }}>
      <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 28px' }}>
        <div className="reveal" style={{ marginBottom: 56 }}>
          <div className="section-label">Career History</div>
          <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(1.7rem,3.5vw,2.4rem)', fontWeight: 700, color: 'var(--ivory)', lineHeight: 1.2, marginBottom: 8 }}>
            Professional Experience
          </h2>
          <p style={{ fontSize: '0.95rem', color: 'var(--body-text)', maxWidth: 540, lineHeight: 1.75 }}>
            Five years of progressive responsibility across IT support, banking operations, education, and technical services.
          </p>
        </div>

        {/* Timeline */}
        <div style={{
          position: 'relative', paddingLeft: 32,
        }}>
          {/* Vertical line */}
          <div style={{
            position: 'absolute', left: 0, top: 6, bottom: 0, width: 1,
            background: 'linear-gradient(to bottom, var(--amber), var(--navy-line) 90%)',
          }} />

          {experience.map((job, i) => (
            <TimelineCard key={job.org + job.period} {...job} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
