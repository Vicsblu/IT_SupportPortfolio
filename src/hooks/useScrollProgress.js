import { useEffect, useState } from 'react'

/**
 * Returns the scroll progress (0–100) as a number.
 * Throttled via requestAnimationFrame for performance.
 */
export function useScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let ticking = false

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollTop = window.scrollY
          const docHeight =
            document.documentElement.scrollHeight - window.innerHeight
          const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0
          setProgress(Math.min(100, Math.max(0, pct)))
          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return progress
}
