import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useScroll } from 'motion/react'
import { Menu, X, Moon, Sun, ArrowUpRight } from 'lucide-react'
import { Logo, Resume } from './ui'

const links = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact']

export default function Navbar({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('Home')
  const [scrolled, setScrolled] = useState(false)
  const menu = useRef(null)
  const { scrollYProgress } = useScroll()
  const Icon = theme === 'dark' ? Sun : Moon
  useEffect(() => {
    const sections = links.map((label) => document.getElementById(label.toLowerCase()))
    function update() {
      setScrolled(window.scrollY > 30)
      const end = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3
      const index = sections.findLastIndex(
        (el) => el.getBoundingClientRect().top <= window.innerHeight * 0.35,
      )
      setActive(end ? 'Contact' : links[Math.max(0, index)])
    }
    function escape(e) {
      if (open && e.key === 'Escape') {
        setOpen(false)
        menu.current.focus()
      }
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    document.addEventListener('keydown', escape)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      document.removeEventListener('keydown', escape)
    }
  }, [open])
  function items(mobile) {
    return links.map((label) => (
      <a
        key={label}
        href={'#' + label.toLowerCase()}
        aria-current={active === label ? 'location' : undefined}
        onClick={() => setOpen(false)}
      >
        {label}
        {!mobile && active === label && (
          <motion.i layoutId="active" transition={{ type: 'spring', stiffness: 350, damping: 33 }} />
        )}
      </a>
    ))
  }
  return (
    <header className={scrolled ? 'scrolled' : ''}>
      <motion.div className="progress" style={{ scaleX: scrollYProgress }} />
      {open && <div className="menu-backdrop" onClick={() => setOpen(false)} />}
      <div
        className="nav-wrap"
        onBlur={(e) => {
          if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false)
        }}
      >
        <div onClick={() => setOpen(false)}>
          <Logo />
        </div>
        <nav className="desktop-nav">{items(false)}</nav>
        <div className="flex items-center gap-3">
          <button
            className="round"
            aria-label={'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' theme'}
            onClick={toggleTheme}
          >
            <motion.span
              key={theme}
              initial={{ rotate: -70, scale: 0.5 }}
              animate={{ rotate: 0, scale: 1 }}
            >
              <Icon size={19} />
            </motion.span>
          </button>
          <Resume className="btn nav-resume">
            Resume <ArrowUpRight size={17} />
          </Resume>
          <button
            ref={menu}
            className="menu-btn"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.nav
              className="mobile-nav"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              {items(true)}
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
