import { useEffect, useRef } from 'react'

/**
 * Attaches an IntersectionObserver to every element with class "reveal"
 * inside the document, adding "visible" when they enter the viewport.
 * Safe to call multiple times — duplicates are handled by the observer.
 */
export function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )

    const elements = document.querySelectorAll('.reveal')
    elements.forEach((el) => observer.observe(el))

    // Immediately mark anything already in view (top of page on load)
    const timer = setTimeout(() => {
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect()
        if (rect.top < window.innerHeight) el.classList.add('visible')
      })
    }, 80)

    return () => {
      observer.disconnect()
      clearTimeout(timer)
    }
  }, [])
}
