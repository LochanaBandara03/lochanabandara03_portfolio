'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { FiArrowUp } from 'react-icons/fi'

const footerLinks = [
  { label: 'About', href: '/about/' },
  { label: 'Skills', href: '/skills/' },
  { label: 'Projects', href: '/projects/' },
  { label: 'Writing', href: '/writing/' },
  { label: 'Workshops', href: '/workshops/' },
  { label: 'Contact', href: '/contact/' },
]

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative z-10 border-t border-paper-border/80 py-8 bg-paper/75 backdrop-blur-[2px]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="w-7 h-7 rounded-sm border border-accent/60 text-accent font-serif text-xs flex items-center justify-center tracking-tight select-none"
          >
            LB
          </span>
          <p className="font-mono text-xs text-ink-muted">
            © {new Date().getFullYear()} Lochana Bandara · Sri Lanka
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-4">
          {footerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-mono text-xs text-ink-muted hover:text-ink transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <motion.button
          type="button"
          onClick={scrollToTop}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.96 }}
          aria-label="Back to top"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted hover:text-ink transition-colors"
        >
          Back to top
          <FiArrowUp className="w-3.5 h-3.5" />
        </motion.button>
      </div>
    </footer>
  )
}
