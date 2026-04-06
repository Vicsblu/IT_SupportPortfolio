/**
 * Lightweight className combiner (no dependency needed)
 * Usage: cn('base', condition && 'extra', 'always')
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}

/**
 * Smoothly scroll to a section by id
 */
export function scrollTo(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}
