import Navbar              from './components/Navbar'
import Hero                from './components/Hero'
import About               from './components/About'
import Skills              from './components/Skills'
import ExperienceTimeline  from './components/ExperienceTimeline'
import Certifications      from './components/Certifications'
import Projects            from './components/Projects'
import Tools               from './components/Tools'
import Contact             from './components/Contact'
import Footer              from './components/Footer'
import ThemeToggle         from './components/ThemeToggle'
import ProgressBar         from './components/ProgressBar'

import { useTheme }        from './hooks/useTheme'
import { useScrollReveal } from './hooks/useScrollReveal'

export default function App() {
  const { isLight, toggleTheme } = useTheme()

  // Wire up all .reveal elements after every render
  useScrollReveal()

  return (
    <>
      <ProgressBar />
      <ThemeToggle isLight={isLight} onToggle={toggleTheme} />
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <ExperienceTimeline />
        <Certifications />
        <Projects />
        <Tools />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
