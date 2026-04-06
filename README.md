# Victor Oguntoyinbo — IT Support Portfolio

A modern, professional portfolio website for Victor Oluwadamilare Oguntoyinbo, built with **Vite + React + Tailwind CSS**.

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build locally
npm run preview
```

## 📁 Project Structure

```
victor-portfolio/
├── index.html                  # HTML entry point
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── vercel.json                 # Vercel SPA routing config
├── .gitignore
├── README.md
└── src/
    ├── main.jsx                # React DOM entry
    ├── App.jsx                 # Root component — wires all sections
    ├── index.css               # Global CSS, design tokens, animations
    │
    ├── data/
    │   └── portfolioData.js    # ★ All content lives here — edit this file
    │
    ├── hooks/
    │   ├── useScrollReveal.js  # IntersectionObserver fade-in on scroll
    │   ├── useScrollProgress.js# Scroll progress bar (0–100%)
    │   ├── useTheme.js         # Dark/light mode + localStorage persistence
    │   └── useCounter.js       # Animated number counter on scroll entry
    │
    ├── utils/
    │   └── helpers.js          # cn() class combiner, scrollTo()
    │
    └── components/
        ├── Navbar.jsx          # Fixed nav with mobile hamburger
        ├── ProgressBar.jsx     # Amber scroll progress bar
        ├── ThemeToggle.jsx     # ☀️/🌙 floating toggle button
        ├── Hero.jsx            # Hero + animated dashboard metrics
        ├── About.jsx           # Profile + education credentials
        ├── Skills.jsx          # Categorised skill cards + soft skills
        ├── ExperienceTimeline.jsx  # Vertical timeline with dot indicators
        ├── Certifications.jsx  # 9-card cert grid
        ├── Projects.jsx        # PAR case studies (Problem/Action/Result)
        ├── Tools.jsx           # Tools & technologies icon grid
        ├── Contact.jsx         # Contact cards + controlled form
        └── Footer.jsx          # Footer with scroll-to links
```

## ✏️ Updating Content

All text, data, and links live in **`src/data/portfolioData.js`**.  
You never need to touch the components to update your name, experience, skills, or certifications.

## 🌐 Deploy to Vercel

```bash
# Option A — Vercel CLI
npm install -g vercel
vercel

# Option B — Push to GitHub, then import at vercel.com
# Build command:  npm run build
# Output dir:     dist
```

The `vercel.json` file is already configured for SPA routing and asset caching.

## 🎨 Design Tokens

All colours and typography are CSS custom properties in `src/index.css`.  
Dark mode is the default; light mode overrides are in the `body.light-mode {}` block.

| Token | Value | Usage |
|---|---|---|
| `--navy` | `#0a1628` | Page background |
| `--navy-card` | `#111d35` | Card backgrounds |
| `--amber` | `#e8a020` | Primary accent |
| `--ivory-dim` | `#c8d6e8` | Body text |

Fonts loaded via Google Fonts in `index.html`:  
- **Libre Baskerville** — headings  
- **IBM Plex Mono** — labels, tags, data  
- **Barlow** — body text
