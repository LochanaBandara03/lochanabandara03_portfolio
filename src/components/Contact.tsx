'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiCheck, FiCopy, FiGithub, FiLinkedin, FiMail, FiMapPin, FiSend } from 'react-icons/fi'
import { SiMedium } from 'react-icons/si'

const EASE = [0.22, 1, 0.36, 1] as const
const EMAIL = 'lochanadisala2003@gmail.com'
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY

const socialLinks = [
  { icon: FiGithub, href: 'https://github.com/LochanaBandara03', label: 'GitHub' },
  { icon: FiLinkedin, href: 'https://www.linkedin.com/in/lochana-bandara-51a723232/', label: 'LinkedIn' },
  { icon: SiMedium, href: 'https://medium.com/@lochanabandara2003', label: 'Medium' },
]

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('submitting')

    try {
      if (WEB3FORMS_KEY) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            ...formData,
          }),
        })
        if (!res.ok) throw new Error('Web3Forms submission failed')
      } else {
        // Direct email delivery to lochanadisala2003@gmail.com via FormSubmit
        const res = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            _subject: formData.subject,
            message: formData.message,
            _template: 'table',
          }),
        })
        const data = await res.json().catch(() => null)
        if (!res.ok || data?.success === 'false') {
          throw new Error('FormSubmit submission failed')
        }
      }

      setStatus('success')
      setFormData({ name: '', email: '', subject: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="relative pt-24 pb-28 sm:pb-36">
      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8">
        {/* Vertical editorial marginalia */}
        <span
          aria-hidden="true"
          className="hidden xl:block vertical-marginalia font-mono text-[11px] tracking-[0.22em] text-ink-subtle opacity-55 absolute -left-10 top-0 select-none"
        >
          06 · CONTACT
        </span>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Details */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="lg:col-span-5 space-y-6"
          >
            <div>
              <p className="font-mono text-xs text-ink-subtle mb-3">06 / Contact</p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.6rem] tracking-tight text-ink">
                Let&apos;s build something meaningful.
              </h2>
              <p className="text-base text-ink-muted mt-3 leading-relaxed">
                Open to Forward Deployed Engineer, Data Engineer, and AI Engineer
                opportunities, collaborations, and technical conversations.
              </p>
            </div>

            <div className="space-y-3">
              <div className="gallery-plate gallery-plate-hover rounded-sm p-4 flex items-center justify-between gap-3">
                <a
                  href={`mailto:${EMAIL}`}
                  className="flex items-center gap-3 min-w-0 group"
                >
                  <FiMail className="w-4 h-4 text-ink-muted group-hover:text-accent shrink-0" />
                  <span className="font-mono text-xs sm:text-sm text-ink truncate group-hover:text-accent transition-colors">
                    {EMAIL}
                  </span>
                </a>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm border border-paper-border bg-paper text-xs font-mono text-ink-muted hover:text-ink transition-colors shrink-0"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {copied ? (
                      <motion.span
                        key="copied"
                        initial={{ opacity: 0, y: 2 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -2 }}
                        className="inline-flex items-center gap-1 text-accent"
                      >
                        <FiCheck className="w-3.5 h-3.5" />
                        Copied
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy"
                        initial={{ opacity: 0, y: 2 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -2 }}
                        className="inline-flex items-center gap-1"
                      >
                        <FiCopy className="w-3.5 h-3.5" />
                        Copy
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              </div>

              <div className="gallery-plate rounded-sm p-4 flex items-center gap-3">
                <FiMapPin className="w-4 h-4 text-ink-muted shrink-0" />
                <span className="font-mono text-xs sm:text-sm text-ink">
                  Sri Lanka
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  className="p-2.5 rounded-sm border border-paper-border bg-paper-elevated text-ink-muted hover:text-accent hover:border-ink transition-colors"
                >
                  <social.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
            className="lg:col-span-7"
          >
            <form onSubmit={handleSubmit} className="gallery-plate rounded-sm p-6 sm:p-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block font-mono text-xs text-ink-muted mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 text-sm bg-paper border border-paper-border rounded-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:border-ink transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block font-mono text-xs text-ink-muted mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="you@company.com"
                    className="w-full px-3.5 py-2.5 text-sm bg-paper border border-paper-border rounded-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:border-ink transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block font-mono text-xs text-ink-muted mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="Role or inquiry"
                  className="w-full px-3.5 py-2.5 text-sm bg-paper border border-paper-border rounded-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:border-ink transition-colors"
                />
              </div>

              <div>
                <label htmlFor="message" className="block font-mono text-xs text-ink-muted mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  placeholder="Share a brief note..."
                  className="w-full px-3.5 py-2.5 text-sm bg-paper border border-paper-border rounded-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:border-ink transition-colors resize-none"
                />
              </div>

              <motion.button
                type="submit"
                disabled={status === 'submitting'}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-medium bg-ink text-paper rounded-sm hover:bg-accent transition-colors disabled:opacity-50"
              >
                <FiSend className="w-4 h-4" />
                {status === 'submitting' ? 'Sending...' : 'Send message'}
              </motion.button>

              {status === 'success' && (
                <p className="font-mono text-xs text-accent">
                  Message sent directly to {EMAIL}. Thank you!
                </p>
              )}
              {status === 'error' && (
                <p className="font-mono text-xs text-red-700">
                  Could not send via form. Please email {EMAIL} directly.
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
