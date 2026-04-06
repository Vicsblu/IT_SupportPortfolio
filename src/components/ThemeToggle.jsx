export default function ThemeToggle({ isLight, onToggle }) {
  return (
    <button
      onClick={onToggle}
      title="Toggle light / dark mode"
      aria-label="Toggle theme"
      style={{
        position: 'fixed', bottom: 28, right: 28, zIndex: 200,
        width: 44, height: 44,
        background: 'var(--navy-card)', border: '1px solid var(--navy-line)',
        borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
        cursor: 'pointer', fontSize: '1.1rem',
        transition: 'border-color 0.28s, background 0.28s',
        boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
      }}
      onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--amber-dim)'; e.currentTarget.style.background = 'var(--navy-mid)' }}
      onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--navy-line)'; e.currentTarget.style.background = 'var(--navy-card)' }}
    >
      {isLight ? '🌙' : '☀️'}
    </button>
  )
}
