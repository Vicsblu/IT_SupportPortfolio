import { personal, metrics } from '../data/portfolioData'
import { useCounter } from '../hooks/useCounter'

function MetricCell({ num, label }) {
  const { ref, displayValue } = useCounter(num)
  return (
    <div
      ref={ref}
      className="card-hover"
      style={{
        background: 'var(--navy-card)', padding: '20px 24px', textAlign: 'center',
        borderRight: '1px solid var(--navy-line)', cursor: 'default',
      }}
      onMouseEnter={(e) => e.currentTarget.style.background = 'var(--navy-mid)'}
      onMouseLeave={(e) => e.currentTarget.style.background = 'var(--navy-card)'}
    >
      <div style={{ fontFamily: 'var(--mono)', fontSize: '1.7rem', fontWeight: 600, color: 'var(--amber)', lineHeight: 1, marginBottom: 4 }}>
        {displayValue}
      </div>
      <div style={{ fontFamily: 'var(--mono)', fontSize: '0.58rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--slate-lt)' }}>
        {label}
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh', display: 'flex', flexDirection: 'column',
        justifyContent: 'center', padding: '100px 0 60px', position: 'relative', overflow: 'hidden',
      }}
    >
      {/* Grid background */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(rgba(26,47,80,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(26,47,80,0.4) 1px, transparent 1px)',
        backgroundSize: '48px 48px',
        maskImage: 'radial-gradient(ellipse at 50% 40%, black 30%, transparent 80%)',
        WebkitMaskImage: 'radial-gradient(ellipse at 50% 40%, black 30%, transparent 80%)',
      }} />

      {/* Amber glow */}
      <div style={{ position: 'absolute', top: -80, right: -80, width: 520, height: 520, background: 'radial-gradient(circle, rgba(232,160,32,0.06) 0%, transparent 65%)', pointerEvents: 'none' }} />

      <div className="container" style={{ position: 'relative', zIndex: 2, maxWidth: 1180, margin: '0 auto', padding: '0 28px' }}>

        {/* Status badge */}
        <div className="reveal" style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          fontFamily: 'var(--mono)', fontSize: '0.65rem', letterSpacing: '0.14em',
          textTransform: 'uppercase', color: 'var(--amber)',
          border: '1px solid rgba(232,160,32,0.25)', padding: '6px 14px',
          borderRadius: 2, marginBottom: 28, background: 'rgba(232,160,32,0.04)',
        }}>
          <span className="pulse-dot" style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--amber)', flexShrink: 0 }} />
          {personal.available}
        </div>

        {/* Name */}
        <h1 className="reveal reveal-d1" style={{
          fontFamily: 'var(--serif)', fontSize: 'clamp(2.4rem, 5.5vw, 4.2rem)',
          fontWeight: 700, color: 'var(--ivory)', lineHeight: 1.05, marginBottom: 6, letterSpacing: '-0.01em',
        }}>
          {personal.name.split(' ').slice(0, 2).join(' ')}<br />
          {personal.name.split(' ').slice(2).join(' ')}
        </h1>

        {/* Title */}
        <div className="reveal reveal-d2" style={{
          fontFamily: 'var(--mono)', fontSize: 'clamp(0.72rem, 1.5vw, 0.88rem)',
          letterSpacing: '0.14em', color: 'var(--amber)', textTransform: 'uppercase', marginBottom: 28,
        }}>
          {personal.title}
        </div>

        {/* Summary */}
        <p className="reveal reveal-d3" style={{
          fontSize: '1.05rem', color: 'var(--body-text)', maxWidth: 580, lineHeight: 1.8, marginBottom: 40,
        }}>
          {personal.summary}
        </p>

        {/* CTA buttons */}
        <div className="reveal reveal-d4" style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 56 }}>
          <a
            href="https://drive.google.com/file/d/1u2geBG81enWRgQpTQiwxFlksMb4VqTnM/view?usp=drive_link"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              fontFamily: 'var(--mono)', fontSize: '0.72rem', letterSpacing: '0.1em',
              textTransform: 'uppercase', fontWeight: 600, color: 'var(--navy)',
              background: 'var(--amber)', padding: '14px 28px', borderRadius: 'var(--radius)',
              border: '1px solid var(--amber)', transition: 'background 0.2s, transform 0.2s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--amber-glow)'; e.currentTarget.style.transform = 'translateY(-1px)' }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--amber)'; e.currentTarget.style.transform = 'none' }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Download CV
          </a>
          <a
            href="#contact"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              fontFamily: 'var(--mono)', fontSize: '0.72rem', letterSpacing: '0.1em',
              textTransform: 'uppercase', fontWeight: 500, color: 'var(--ivory-dim)',
              background: 'transparent', padding: '14px 28px', borderRadius: 'var(--radius)',
              border: '1px solid var(--navy-line)', transition: 'border-color 0.2s, color 0.2s, transform 0.2s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--slate-lt)'; e.currentTarget.style.color = 'var(--ivory)'; e.currentTarget.style.transform = 'translateY(-1px)' }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--navy-line)'; e.currentTarget.style.color = 'var(--ivory-dim)'; e.currentTarget.style.transform = 'none' }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            Contact Me
          </a>
        </div>

        {/* Metrics dashboard */}
        <div className="reveal reveal-d5" style={{
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
          background: 'var(--navy-line)', border: '1px solid var(--navy-line)',
          borderRadius: 'var(--radius)', overflow: 'hidden', maxWidth: 700,
        }}>
          {metrics.map((m) => <MetricCell key={m.label} {...m} />)}
        </div>
      </div>
    </section>
  )
}
