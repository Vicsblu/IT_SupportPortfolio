import { useState, useEffect } from 'react'
import { personal } from '../data/portfolioData'
import { scrollTo } from '../utils/helpers'

const NAV_LINKS = [
  { label: 'About',       id: 'about' },
  { label: 'Skills',      id: 'skills' },
  { label: 'Experience',  id: 'experience' },
  { label: 'Certs',       id: 'certifications' },
  { label: 'Projects',    id: 'projects' },
  { label: 'Contact',     id: 'contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (id) => {
    scrollTo(id)
    setOpen(false)
  }

  return (
    <nav
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? 'rgba(10,22,40,0.96)' : 'rgba(10,22,40,0.92)',
        backdropFilter: 'blur(14px)',
        borderBottom: '1px solid var(--navy-line)',
        transition: 'background 0.28s',
      }}
    >
      <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 60 }}>

        {/* Logo */}
        <div style={{ fontFamily: 'var(--mono)', fontSize: '0.75rem', fontWeight: 600, color: 'var(--amber)', letterSpacing: '0.08em' }}>
          {personal.initials}<span style={{ color: 'var(--ivory-dim)' }}>.it</span>
        </div>

        {/* Desktop links */}
        <ul style={{ display: 'flex', listStyle: 'none', gap: 2 }} className="hide-mobile">
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <button
                onClick={() => handleNav(link.id)}
                style={{
                  fontFamily: 'var(--mono)', fontSize: '0.68rem', letterSpacing: '0.1em',
                  textTransform: 'uppercase', color: 'var(--slate-lt)', padding: '6px 14px',
                  borderRadius: 'var(--radius)', background: 'none', border: 'none', cursor: 'pointer',
                  transition: 'color 0.2s, background 0.2s',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--amber)'; e.currentTarget.style.background = 'rgba(232,160,32,0.06)' }}
                onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--slate-lt)'; e.currentTarget.style.background = 'none' }}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href={`mailto:${personal.email}`}
          className="hide-mobile"
          style={{
            fontFamily: 'var(--mono)', fontSize: '0.68rem', letterSpacing: '0.1em',
            textTransform: 'uppercase', color: 'var(--navy)', background: 'var(--amber)',
            padding: '7px 18px', borderRadius: 'var(--radius)', fontWeight: 600,
            transition: 'background 0.2s',
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = 'var(--amber-glow)'}
          onMouseLeave={(e) => e.currentTarget.style.background = 'var(--amber)'}
        >
          Hire Me
        </a>

        {/* Hamburger */}
        <button
          className="show-mobile"
          onClick={() => setOpen(!open)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'none', flexDirection: 'column', gap: 5, padding: 4 }}
          aria-label="Toggle menu"
        >
          {[0, 1, 2].map((i) => (
            <span key={i} style={{ display: 'block', width: 22, height: 2, background: 'var(--ivory-dim)', borderRadius: 1 }} />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{ background: 'var(--navy-card)', borderTop: '1px solid var(--navy-line)', padding: '12px 28px 20px' }}>
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNav(link.id)}
              style={{
                display: 'block', width: '100%', textAlign: 'left',
                fontFamily: 'var(--mono)', fontSize: '0.72rem', letterSpacing: '0.1em',
                textTransform: 'uppercase', color: 'var(--slate-lt)',
                padding: '12px 0', borderBottom: '1px solid var(--navy-line)',
                background: 'none', border: 'none', borderBottom: '1px solid var(--navy-line)',
                cursor: 'pointer',
              }}
            >
              {link.label}
            </button>
          ))}
          <a
            href={`mailto:${personal.email}`}
            style={{
              display: 'inline-block', marginTop: 16,
              fontFamily: 'var(--mono)', fontSize: '0.7rem', letterSpacing: '0.1em',
              textTransform: 'uppercase', color: 'var(--navy)', background: 'var(--amber)',
              padding: '8px 20px', borderRadius: 'var(--radius)', fontWeight: 600,
            }}
          >
            Hire Me
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hide-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
      `}</style>
    </nav>
  )
}
