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
    if (isProjectPage && section !== 'hero') {
      window.location.href = `/#${section}`
      return
    }
    if (section === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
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
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: showNavbar ? 0 : -100, opacity: showNavbar ? 1 : 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-6 left-0 right-0 z-[100] flex justify-center w-full px-4 pointer-events-none"
      >
        <div className="flex items-center gap-2 md:gap-6 px-4 md:px-6 py-3 md:py-3.5 bg-background/70 backdrop-blur-2xl border border-foreground/10 rounded-full shadow-2xl shadow-black/10 pointer-events-auto">
          {/* Logo / Brand */}
          <a
            href={href('hero')}
            onClick={(e) => { e.preventDefault(); scrollToSection('hero') }}
            className="hidden sm:block text-foreground font-bold tracking-tighter text-lg mr-4 md:mr-6 hover:opacity-70 transition-opacity"
          >
            SB<span className="text-indigo-500">.</span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((item) => (
              <a
                key={item.section}
                href={href(item.section)}
                onClick={(e) => { e.preventDefault(); scrollToSection(item.section) }}
                className="text-sm font-medium text-foreground/60 hover:text-foreground transition-colors relative group"
              >
                {item.label}
                <span className="absolute -bottom-1.5 left-0 w-0 h-[2px] bg-indigo-500 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          <div className="w-[1px] h-4 bg-foreground/10 hidden md:block mx-2" />

          {/* Actions */}
          <div className="flex items-center gap-2 md:gap-3">
            <button
              onClick={toggleTheme}
              className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-foreground/5 text-foreground/80 transition-colors cursor-pointer"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            
            <a
              href={href('contact')}
              onClick={(e) => { e.preventDefault(); scrollToSection('contact') }}
              className="hidden sm:flex items-center justify-center px-6 py-2 text-sm font-semibold bg-foreground text-background rounded-full hover:scale-105 active:scale-95 transition-all duration-300 shadow-md"
            >
              Let's Talk
            </a>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden w-9 h-9 flex items-center justify-center rounded-full hover:bg-foreground/5 text-foreground/80 cursor-pointer"
              onClick={() => setMenuOpen(true)}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[200] bg-background/95 backdrop-blur-2xl flex flex-col pt-24 px-8 md:hidden"
          >
            <button
              className="absolute top-8 right-8 text-foreground/80 hover:text-foreground bg-foreground/5 p-3 rounded-full cursor-pointer"
              onClick={() => setMenuOpen(false)}
            >
              <X size={24} />
            </button>
            <div className="flex flex-col gap-8 text-4xl font-bold mt-10 tracking-tight">
              {[...navLinks, { label: 'Contact', section: 'contact' }].map((item) => (
                <a
                  key={item.section}
                  href={href(item.section)}
                  className="text-foreground/80 hover:text-foreground hover:translate-x-2 transition-all duration-300"
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection(item.section)
                  }}
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="mt-auto mb-16">
              <p className="text-sm text-foreground/50 mb-4 font-mono">SOCIALS</p>
              <div className="flex gap-6 text-foreground/80 font-medium">
                <a href="https://linkedin.com/in/shubhranshux" className="hover:text-indigo-500 transition-colors">LinkedIn</a>
                <a href="https://github.com/shubhranshux" className="hover:text-indigo-500 transition-colors">GitHub</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {isProjectPage && (
        <div className="fixed top-28 left-6 md:left-12 z-40">
          <ProjectBackButton />
        </div>
      )}
    </>
  )
}
