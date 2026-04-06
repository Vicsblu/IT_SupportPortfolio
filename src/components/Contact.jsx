import { useState } from 'react'
import { personal } from '../data/portfolioData'

const contactItems = [
  { icon: '📧', label: 'Email Address',    value: personal.email,        href: `mailto:${personal.email}` },
  { icon: '📞', label: 'Phone / WhatsApp', value: personal.phone,        href: `tel:+2348159730671` },
  { icon: '💼', label: 'LinkedIn Profile', value: personal.linkedinLabel, href: personal.linkedin, external: true },
  { icon: '📍', label: 'Location',         value: personal.location,     href: null },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 3500)
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <section id="contact" style={{ padding: '96px 0', background: 'var(--navy-mid)', borderTop: '1px solid var(--navy-line)' }}>
      <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 28px' }}>
        <div className="reveal" style={{ marginBottom: 56 }}>
          <div className="section-label">Get In Touch</div>
          <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(1.7rem,3.5vw,2.4rem)', fontWeight: 700, color: 'var(--ivory)', lineHeight: 1.2, marginBottom: 8 }}>
            Let's Connect
          </h2>
          <p style={{ fontSize: '0.95rem', color: 'var(--body-text)', maxWidth: 540, lineHeight: 1.75 }}>
            Available for senior IT support roles, system administration positions, and IT operations opportunities. Reach out directly or send a message below.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 60 }} className="contact-grid">

          {/* Contact info cards */}
          <div className="reveal" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {contactItems.map((item) => {
              const inner = (
                <>
                  <div style={{
                    width: 40, height: 40, borderRadius: '50%',
                    background: 'rgba(232,160,32,0.08)', border: '1px solid rgba(232,160,32,0.2)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1rem', flexShrink: 0,
                  }}>
                    {item.icon}
                  </div>
                  <div>
                    <div style={{ fontFamily: 'var(--mono)', fontSize: '0.6rem', letterSpacing: '0.12em', color: 'var(--slate-lt)', textTransform: 'uppercase', marginBottom: 2 }}>
                      {item.label}
                    </div>
                    <div style={{ fontSize: '0.88rem', color: 'var(--ivory-dim)', fontWeight: 500 }}>
                      {item.value}
                    </div>
                  </div>
                </>
              )

              const cardStyle = {
                display: 'flex', alignItems: 'center', gap: 16,
                background: 'var(--navy-card)', border: '1px solid var(--navy-line)',
                borderRadius: 'var(--radius)', padding: '18px 20px',
                transition: 'border-color 0.28s',
              }

              return item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  style={cardStyle}
                  onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--amber-dim)'}
                  onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--navy-line)'}
                >
                  {inner}
                </a>
              ) : (
                <div
                  key={item.label}
                  style={cardStyle}
                  onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--amber-dim)'}
                  onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--navy-line)'}
                >
                  {inner}
                </div>
              )
            })}
          </div>

          {/* Contact form */}
          <div className="reveal reveal-d2">
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }} className="form-row">
                <FormField label="Full Name" name="name" type="text" placeholder="Your full name" value={form.name} onChange={handleChange} />
                <FormField label="Email Address" name="email" type="email" placeholder="your@email.com" value={form.email} onChange={handleChange} />
              </div>
              <FormField label="Subject" name="subject" type="text" placeholder="Job opportunity / Collaboration / General inquiry" value={form.subject} onChange={handleChange} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <label style={{ fontFamily: 'var(--mono)', fontSize: '0.62rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--slate-lt)' }}>
                  Message
                </label>
                <textarea
                  name="message"
                  placeholder="Describe the role, project, or reason for reaching out..."
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  style={{
                    background: 'var(--navy-card)', border: '1px solid var(--navy-line)',
                    borderRadius: 'var(--radius)', color: 'var(--ivory-dim)',
                    fontFamily: 'Barlow, sans-serif', fontSize: '0.9rem',
                    padding: '12px 16px', width: '100%', outline: 'none',
                    resize: 'vertical', minHeight: 130,
                    transition: 'border-color 0.28s, background 0.28s',
                  }}
                  onFocus={(e) => { e.currentTarget.style.borderColor = 'var(--amber-dim)'; e.currentTarget.style.background = 'var(--navy-mid)' }}
                  onBlur={(e) => { e.currentTarget.style.borderColor = 'var(--navy-line)'; e.currentTarget.style.background = 'var(--navy-card)' }}
                />
              </div>

              <button
                type="submit"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 8, alignSelf: 'flex-start',
                  fontFamily: 'var(--mono)', fontSize: '0.72rem', letterSpacing: '0.1em',
                  textTransform: 'uppercase', fontWeight: 600,
                  color: sent ? '#fff' : 'var(--navy)',
                  background: sent ? '#2a7a4a' : 'var(--amber)',
                  padding: '14px 32px', borderRadius: 'var(--radius)',
                  border: 'none', cursor: 'pointer',
                  transition: 'background 0.28s, transform 0.2s',
                }}
                onMouseEnter={(e) => { if (!sent) { e.currentTarget.style.background = 'var(--amber-glow)'; e.currentTarget.style.transform = 'translateY(-1px)' } }}
                onMouseLeave={(e) => { e.currentTarget.style.background = sent ? '#2a7a4a' : 'var(--amber)'; e.currentTarget.style.transform = 'none' }}
              >
                {sent ? (
                  '✓ Message Sent!'
                ) : (
                  <>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
                    </svg>
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) { .contact-grid { grid-template-columns: 1fr !important; gap: 40px !important; } }
        @media (max-width: 480px)  { .form-row { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}

function FormField({ label, name, type, placeholder, value, onChange }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <label style={{ fontFamily: 'var(--mono)', fontSize: '0.62rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--slate-lt)' }}>
        {label}
      </label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        style={{
          background: 'var(--navy-card)', border: '1px solid var(--navy-line)',
          borderRadius: 'var(--radius)', color: 'var(--ivory-dim)',
          fontFamily: 'Barlow, sans-serif', fontSize: '0.9rem',
          padding: '12px 16px', width: '100%', outline: 'none',
          transition: 'border-color 0.28s, background 0.28s',
        }}
        onFocus={(e) => { e.currentTarget.style.borderColor = 'var(--amber-dim)'; e.currentTarget.style.background = 'var(--navy-mid)' }}
        onBlur={(e) => { e.currentTarget.style.borderColor = 'var(--navy-line)'; e.currentTarget.style.background = 'var(--navy-card)' }}
      />
    </div>
  )
}
