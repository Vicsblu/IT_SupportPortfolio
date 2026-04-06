import { personal } from '../data/portfolioData'
import { scrollTo } from '../utils/helpers'

const footerLinks = [
  { label: 'Top',        action: () => scrollTo('hero') },
  { label: 'About',      action: () => scrollTo('about') },
  { label: 'Experience', action: () => scrollTo('experience') },
  { label: 'Projects',   action: () => scrollTo('projects') },
]

export default function Footer() {
  return (
    <footer style={{ background: 'var(--navy)', borderTop: '1px solid var(--navy-line)', padding: '28px 0' }}>
      <div style={{
        maxWidth: 1180, margin: '0 auto', padding: '0 28px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexWrap: 'wrap', gap: 12,
      }}>
        <div style={{ fontFamily: 'var(--mono)', fontSize: '0.65rem', color: 'var(--slate)', letterSpacing: '0.06em' }}>
          © {new Date().getFullYear()} {personal.nameShort} · IT Support Specialist · Lagos, Nigeria
        </div>

        <div style={{ display: 'flex', gap: 20 }}>
          {footerLinks.map((link) => (
            <button
              key={link.label}
              onClick={link.action}
              style={{
                fontFamily: 'var(--mono)', fontSize: '0.65rem', color: 'var(--slate)',
                background: 'none', border: 'none', cursor: 'pointer',
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'var(--amber)'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'var(--slate)'}
            >
              {link.label}
            </button>
          ))}
          <a
            href={`mailto:${personal.email}`}
            style={{ fontFamily: 'var(--mono)', fontSize: '0.65rem', color: 'var(--slate)', transition: 'color 0.2s' }}
            onMouseEnter={(e) => e.currentTarget.style.color = 'var(--amber)'}
            onMouseLeave={(e) => e.currentTarget.style.color = 'var(--slate)'}
          >
            Email
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontFamily: 'var(--mono)', fontSize: '0.65rem', color: 'var(--slate)', transition: 'color 0.2s' }}
            onMouseEnter={(e) => e.currentTarget.style.color = 'var(--amber)'}
            onMouseLeave={(e) => e.currentTarget.style.color = 'var(--slate)'}
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  )
}
