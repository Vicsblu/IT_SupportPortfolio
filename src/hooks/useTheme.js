import { useState, useEffect } from 'react'

/**
 * Manages dark / light mode.
 * Persists preference to localStorage.
 */
export function useTheme() {
  const [isLight, setIsLight] = useState(() => {
    return localStorage.getItem('theme') === 'light'
  })

  useEffect(() => {
    if (isLight) {
      document.body.classList.add('light-mode')
      localStorage.setItem('theme', 'light')
    } else {
      document.body.classList.remove('light-mode')
      localStorage.setItem('theme', 'dark')
    }
  }, [isLight])

  const toggleTheme = () => setIsLight((prev) => !prev)

  return { isLight, toggleTheme }
}
