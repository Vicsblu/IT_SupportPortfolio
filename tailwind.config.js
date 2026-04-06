/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        mono: ['"IBM Plex Mono"', 'monospace'],
        serif: ['"Libre Baskerville"', 'serif'],
        sans: ['Barlow', 'sans-serif'],
      },
      colors: {
        navy:     '#0a1628',
        'navy-mid':  '#0f2040',
        'navy-card': '#111d35',
        'navy-line': '#1a2f50',
        amber:    '#e8a020',
        'amber-dim': '#b87d18',
        'amber-glow':'#ffc84a',
        slate:    '#4a6080',
        'slate-lt':  '#7a96b8',
        ivory:    '#f0f4fa',
        'ivory-dim': '#c8d6e8',
        body:     '#9ab0cc',
      },
    },
  },
  plugins: [],
}
