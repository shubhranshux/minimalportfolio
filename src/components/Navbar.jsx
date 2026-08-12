import { useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Sun, Moon, Menu, X } from 'lucide-react'
import { useTheme } from './ThemeProvider.jsx'
import ProjectBackButton from './ProjectBackButton.jsx'

export default function Navbar() {
  const location = useLocation()
  const isProjectPage = location.pathname.startsWith('/projects')
  const { theme, toggleTheme } = useTheme()

  const [showNavbar, setShowNavbar] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScrollY && window.scrollY > 80) {
        setShowNavbar(false)
      } else {
        setShowNavbar(true)
      }
      setScrolled(window.scrollY > 20)
      setLastScrollY(window.scrollY)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY])

  const href = (section) =>
    isProjectPage ? `/#${section}` : `#${section}`

  const scrollToSection = (section) => {
    setMenuOpen(false)
    if (isProjectPage) return
    setTimeout(() => {
      document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' })
    }, 100)
  }

  const navLinks = [
    { label: 'Services', section: 'services' },
    { label: 'Work', section: 'projects' },
    { label: 'Skills', section: 'skills' },
    { label: 'About', section: 'about' },
  ]

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: showNavbar ? 0 : -100 }}
      transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
      className="fixed top-0 left-0 w-full z-50 py-4 px-4 md:px-6"
    >
      <div className={`max-w-5xl mx-auto flex items-center justify-between rounded-2xl px-4 md:px-6 py-3 transition-all duration-500 ${scrolled ? 'bg-background/70 backdrop-blur-2xl border border-foreground/[0.08] shadow-lg shadow-black/[0.03] dark:shadow-black/20' : 'bg-transparent'}`}>

        {/* ── Logo / Brand ──────────────────── */}
        <a
          href={href('hero')}
          onClick={(e) => { e.preventDefault(); scrollToSection('hero') }}
          className="hover:opacity-70 transition-opacity duration-300 select-none"
        >
          <img src="/logo.png" alt="Shubhranshu Behera" className="h-12 md:h-14 w-auto" />
        </a>

        {/* ── Desktop Nav Links (center) ──────────────────── */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((item) => (
            <a
              key={item.section}
              href={href(item.section)}
              onClick={(e) => { e.preventDefault(); scrollToSection(item.section) }}
              className="relative px-4 py-2 text-sm font-medium text-muted hover:text-foreground transition-colors duration-300 rounded-xl hover:bg-foreground/[0.05] group"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* ── Right Actions ──────────────────── */}
        <div className="flex items-center gap-2">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="w-9 h-9 flex items-center justify-center rounded-xl border border-foreground/[0.08] hover:border-foreground/20 hover:bg-foreground/[0.05] transition-all duration-300 cursor-pointer text-foreground/60 hover:text-foreground"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          {/* Contact CTA - Desktop */}
          <a
            href={href('contact')}
            onClick={(e) => { e.preventDefault(); scrollToSection('contact') }}
            className="hidden md:inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-sm font-medium bg-foreground text-background hover:opacity-90 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-sm"
          >
            Let's Talk
            <span className="text-xs">↗</span>
          </a>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-xl border border-foreground/[0.08] hover:border-foreground/20 hover:bg-foreground/[0.05] transition-all duration-300 text-foreground/60 hover:text-foreground"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <Menu size={16} />
          </button>
        </div>
      </div>

      {/* ── Project Back Button ──────────────────── */}
      {isProjectPage && (
        <div className="max-w-5xl mx-auto px-6 pt-2">
          <ProjectBackButton />
        </div>
      )}

      {/* ── Mobile Menu Overlay ──────────────────── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-background/98 backdrop-blur-3xl flex flex-col z-[10000] md:hidden"
          >
            {/* Mobile Header */}
            <div className="flex items-center justify-between px-6 py-5">
              <img src="/logo.png" alt="Shubhranshu Behera" className="h-12 w-auto" />
              <button
                className="w-10 h-10 flex items-center justify-center rounded-xl bg-foreground/[0.06] hover:bg-foreground/10 transition-colors text-foreground"
                onClick={() => setMenuOpen(false)}
              >
                <X size={18} />
              </button>
            </div>

            {/* Mobile Links */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.06, delayChildren: 0.1 },
                },
              }}
              className="flex flex-col gap-1 px-6 flex-1"
            >
              {[...navLinks, { label: 'Contact', section: 'contact' }].map((item, i) => (
                <motion.a
                  key={item.section}
                  href={href(item.section)}
                  variants={{
                    hidden: { opacity: 0, x: -20 },
                    visible: { opacity: 1, x: 0 },
                  }}
                  className="text-3xl sm:text-4xl font-semibold text-foreground hover:text-indigo-500 transition-colors duration-300 py-3 border-b border-foreground/[0.05]"
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection(item.section)
                  }}
                >
                  {item.label}
                </motion.a>
              ))}
            </motion.div>

            {/* Mobile Footer */}
            <div className="px-6 py-8 space-y-4">
              <div className="text-xs uppercase tracking-widest text-foreground/40 font-medium">Get in touch</div>
              <div className="text-foreground/80 text-sm">shubhranshu1012@gmail.com</div>

              <div className="flex gap-5 pt-2 text-sm text-foreground/50">
                <a href="https://linkedin.com/in/shubhranshux" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">LinkedIn</a>
                <a href="https://github.com/shubhranshux" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">GitHub</a>
                <a href="https://leetcode.com/u/shubhranshux" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">LeetCode</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
