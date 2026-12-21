import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import { Experience, Education } from './components/Experience'
import { Contact, Footer } from './components/Contact'
import { Boundary, NoticeProvider } from './components/ui'

export default function App() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme)
  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('theme', next)
    } catch {
      /* Private browsing */
    }
    setTheme(next)
  }
  return (
    <Boundary fallback={<p className="p-10">The page couldn’t load. Please reload to try again.</p>}>
      <NoticeProvider>
        <a href="#home" className="skip">
          Skip to content
        </a>
        <Navbar theme={theme} toggleTheme={toggleTheme} />
        <main>
          <Hero theme={theme} />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Education />
          <Contact />
        </main>
        <Footer />
      </NoticeProvider>
    </Boundary>
  )
}
