'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion'
import { FiMenu, FiX } from 'react-icons/fi'

const navItems = [
  { name: 'About', href: '/about/' },
  { name: 'Skills', href: '/skills/' },
  { name: 'Projects', href: '/projects/' },
  { name: 'Writing', href: '/writing/' },
  { name: 'Workshops', href: '/workshops/' },
  { name: 'Contact', href: '/contact/' },
]

export default function Navbar() {
  const pathname = usePathname()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  })

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        isScrolled
          ? 'bg-paper/90 backdrop-blur-md border-b border-paper-border'
          : 'bg-paper border-b border-transparent'
      }`}
    >
      {/* Top Scroll Progress Hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-[2px] bg-ink origin-left fixed top-0 left-0 right-0 z-50"
      />

      <nav
        aria-label="Primary"
        className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between"
      >
        <Link
          href="/"
          className="font-serif text-xl sm:text-2xl tracking-tight text-ink hover:text-accent transition-colors"
        >
          Lochana Bandara
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/' && pathname?.startsWith(item.href))
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`relative text-sm transition-colors group py-1 ${
                  isActive ? 'text-ink font-medium' : 'text-ink-muted hover:text-ink'
                }`}
              >
                {item.name}
                <span
                  className={`absolute bottom-0 left-0 h-px bg-ink transition-all duration-200 ${
                    isActive ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </Link>
            )
          })}
          <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.97 }}>
            <Link
              href="/contact/"
              className="px-4 py-2 text-sm font-medium bg-ink text-paper rounded-full hover:bg-accent transition-colors inline-block"
            >
              Get in touch
            </Link>
          </motion.div>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={isMobileMenuOpen}
          className="md:hidden p-2 rounded-lg border border-paper-border text-ink hover:bg-paper-elevated transition-colors"
        >
          {isMobileMenuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden border-t border-paper-border bg-paper-elevated"
          >
            <div className="px-5 py-4 space-y-3">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block py-1.5 text-sm text-ink-muted hover:text-ink transition-colors"
                >
                  {item.name}
                </Link>
              ))}
              <Link
                href="/contact/"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block w-full text-center px-4 py-2.5 text-sm font-medium bg-ink text-paper rounded-full hover:bg-accent transition-colors"
              >
                Get in touch
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
