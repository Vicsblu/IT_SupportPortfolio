import { useEffect, useRef, useState } from 'react'

/**
 * Animates a numeric string (e.g. "5+", "9+", "3") counting up
 * from 0 when the element enters the viewport.
 *
 * Usage:
 *   const { ref, displayValue } = useCounter('5+', 1400)
 */
export function useCounter(target, duration = 1400) {
  const ref = useRef(null)
  const [displayValue, setDisplayValue] = useState('0')
  const hasPlus = String(target).includes('+')
  const numericTarget = parseInt(target)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()

        let startTime = null
        const step = (timestamp) => {
          if (!startTime) startTime = timestamp
          const progress = Math.min((timestamp - startTime) / duration, 1)
          const eased = 1 - Math.pow(1 - progress, 3)
          const current = Math.floor(eased * numericTarget)
          setDisplayValue(progress < 1 ? String(current) + (hasPlus ? '+' : '') : target)
          if (progress < 1) requestAnimationFrame(step)
        }
        requestAnimationFrame(step)
      },
      { threshold: 0.5 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [target, duration, numericTarget, hasPlus])

  return { ref, displayValue }
}
