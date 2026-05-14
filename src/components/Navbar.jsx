import { useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Sun, Moon } from 'lucide-react'
import { useTheme } from './ThemeProvider.jsx'
import ProjectBackButton from './ProjectBackButton.jsx'

export default function Navbar() {
  const location = useLocation()
  const isProjectPage = location.pathname.startsWith('/projects')
  const { theme, toggleTheme } = useTheme()

  const [showNavbar, setShowNavbar] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)
  const [lastScrollY, setLastScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScrollY && window.scrollY > 80) {
        setShowNavbar(false)
      } else {
        setShowNavbar(true)
      }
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

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: showNavbar ? 0 : -100 }}
      transition={{ duration: 0.4 }}
      className="fixed top-0 left-0 w-full z-50 bg-white/80 dark:bg-black/90 backdrop-blur-xl py-5 transition-all duration-500"
    >
      <div className="w-full px-6 md:px-8 flex items-center justify-between">
        <div className="md:hidden">
          <a
            href={href('contact')}
            onClick={(e) => { e.preventDefault(); scrollToSection('contact') }}
            className="px-3 py-1.5 border border-foreground/10 rounded-full text-xs text-foreground hover:border-foreground transition-all"
          >
            Contact ↗
          </a>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted">
          {['services', 'projects', 'skills', 'about'].map((section) => (
            <a
              key={section}
              href={href(section)}
              onClick={(e) => { e.preventDefault(); scrollToSection(section) }}
              className="relative group"
            >
              <span className="group relative overflow-hidden inline-block">
                <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                  {section === 'projects' ? 'Work' : section.charAt(0).toUpperCase() + section.slice(1)}
                </span>
                <span className="absolute left-0 top-0 block translate-y-full transition-transform duration-300 group-hover:translate-y-0 text-foreground font-semibold">
                  {section === 'projects' ? 'Work' : section.charAt(0).toUpperCase() + section.slice(1)}
                </span>
              </span>
            </a>
          ))}
        </div>
        <div className="flex items-center gap-3 ml-auto">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full border border-foreground/10 hover:border-foreground/30 hover:bg-foreground/5 transition-all duration-300 cursor-pointer"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <a
            href={href('contact')}
            onClick={(e) => { e.preventDefault(); scrollToSection('contact') }}
            className="hidden md:inline-flex mr-2 px-5 py-2 rounded-full text-sm border border-foreground/20 bg-foreground/5 hover:bg-foreground hover:text-background hover:shadow-lg hover:scale-105 transition-all duration-300"
          >
            Contact ↗
          </a>

          <button
            className="md:hidden text-foreground text-xl ml-2 hover:scale-110 transition duration-300 pointer-events-auto"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </div>
      </div>

      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.3 }}
          className="fixed top-0 left-0 w-full h-screen bg-background/95 backdrop-blur-2xl flex flex-col justify-between px-8 py-12 text-foreground z-[10000] md:hidden pointer-events-auto"
        >
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.08,
                },
              },
            }}
            className="flex flex-col gap-4 text-4xl font-semibold"
          >
            {[
              { label: 'SERVICES', section: 'services' },
              { label: 'WORK', section: 'projects' },
              { label: 'SKILLS', section: 'skills' },
              { label: 'ABOUT', section: 'about' },
              { label: 'CONTACT', section: 'contact' },
            ].map((item) => (
              <a
                key={item.section}
                href={href(item.section)}
                className="hover:opacity-80 hover:text-foreground transition-all duration-300 ease-out"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection(item.section)
                }}
              >
                {item.label}
              </a>
            ))}
          </motion.div>

          <div className="text-sm text-foreground/60">
            <div className="mb-2">EMAIL ADDRESS</div>
            <div className="text-foreground">shubhranshu1012@gmail.com</div>

            <div className="mt-6 flex gap-6 text-foreground/70">
              <a href="https://linkedin.com/in/shubhranshux" target="_blank" rel="noopener noreferrer" className="hover:text-foreground">LinkedIn</a>
              <a href="https://github.com/shubhranshux" target="_blank" rel="noopener noreferrer" className="hover:text-foreground">GitHub</a>
              <a href="https://leetcode.com/u/shubhranshux" target="_blank" rel="noopener noreferrer" className="hover:text-foreground">LeetCode</a>
            </div>
          </div>

          <button
            className="absolute top-6 right-6 text-3xl bg-foreground/10 rounded-full w-12 h-12 flex items-center justify-center pointer-events-auto"
            onClick={() => setMenuOpen(false)}
          >
            ✕
          </button>
        </motion.div>
      )}

      {isProjectPage && (
        <div className="max-w-7xl mx-auto px-6 md:px-12 pt-3 pb-1 border-t border-foreground/[0.05] mt-3">
          <ProjectBackButton />
        </div>
      )}
    </motion.nav>
  )
}
