'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'
import { FiGithub, FiLinkedin, FiArrowDownRight } from 'react-icons/fi'
import { SiMedium } from 'react-icons/si'

const EASE = [0.22, 1, 0.36, 1] as const

const socialLinks = [
  { icon: FiGithub, href: 'https://github.com/LochanaBandara03', label: 'GitHub' },
  { icon: FiLinkedin, href: 'https://www.linkedin.com/in/lochana-bandara-51a723232/', label: 'LinkedIn' },
  { icon: SiMedium, href: 'https://medium.com/@lochanabandara2003', label: 'Medium' },
]

const pipelineStages = [
  {
    step: '01',
    title: 'Data Ingestion & Modeling',
    detail: 'SQL · PySpark · Kafka · dbt',
  },
  {
    step: '02',
    title: 'Orchestration & Warehousing',
    detail: 'Airflow · DuckDB · PostgreSQL',
  },
  {
    step: '03',
    title: 'AI, RAG & Model Serving',
    detail: 'PyTorch · LangGraph · Vector DBs',
  },
  {
    step: '04',
    title: 'Forward Deployed Delivery',
    detail: 'FastAPI · Docker · Production APIs',
  },
]

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const branchY = useTransform(scrollYProgress, [0, 1], [0, 48])
  const branchScale = useTransform(scrollYProgress, [0, 1], [1, 1.04])

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative overflow-hidden pt-14 pb-16 sm:pt-20 sm:pb-20"
    >
      {/* Sumi-e Sakura Branch Artwork with scroll parallax + organic wind sway */}
      <motion.div
        aria-hidden="true"
        style={{ y: branchY, scale: branchScale }}
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 0.92, x: 0 }}
        transition={{ duration: 0.9, ease: EASE }}
        className="pointer-events-none select-none absolute right-0 top-6 sm:top-4 lg:top-0 w-[340px] sm:w-[520px] lg:w-[680px] z-0"
      >
        <motion.div
          animate={{ rotate: [0, 1.4, -0.6, 1.0, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: 'right center' }}
        >
          <Image
            src="/sakura-branch.jpg"
            alt=""
            width={1376}
            height={768}
            priority
            className="w-full h-auto mix-blend-multiply"
          />
        </motion.div>
      </motion.div>

      <div className="relative z-20 max-w-5xl mx-auto px-5 sm:px-8">
        {/* Vertical editorial marginalia (English only) */}
        <motion.span
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.55 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="hidden xl:block vertical-marginalia font-mono text-[11px] tracking-[0.22em] text-ink-subtle absolute -left-10 top-2 select-none"
        >
          INK &amp; SAKURA · DATA &amp; AI
        </motion.span>

        <div className="max-w-2xl">
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="font-serif text-4xl sm:text-5xl lg:text-[3.85rem] leading-[1.06] tracking-tight text-ink mb-8"
          >
            Engineering data and AI systems{' '}
            <span className="relative inline-block italic">
              built to ship
              <svg
                aria-hidden="true"
                viewBox="0 0 240 14"
                fill="none"
                preserveAspectRatio="none"
                className="absolute -bottom-2 left-0 w-full h-3 overflow-visible"
              >
                <motion.path
                  d="M 2 9 Q 70 3, 140 8 T 238 6"
                  stroke="#141413"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.75 }}
                  transition={{ duration: 0.85, delay: 0.38, ease: EASE }}
                />
              </svg>
            </span>
            .
          </motion.h1>

          {/* Monospace Identity Block */}
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: EASE }}
            className="font-mono text-xs sm:text-sm text-ink-muted space-y-1.5 mb-8 pl-4 border-l-2 border-ink bg-paper/75 backdrop-blur-[2px] py-1.5 pr-3 inline-block"
          >
            <p className="text-ink font-medium">Lochana Bandara</p>
            <p>Final-Year Computer Engineering · University of Sri Jayewardenepura</p>
            <p>Focus: Forward Deployed · Data Engineering · AI Engineering</p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22, ease: EASE }}
            className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-xl mb-9 bg-paper/65 backdrop-blur-[1px]"
          >
            I design reliable data pipelines, retrieval-augmented AI systems, and
            production software that turn complex engineering problems into measurable
            real-world outcomes.
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28, ease: EASE }}
            className="flex flex-wrap items-center gap-3 mb-10"
          >
            <motion.a
              href="#skills"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-ink text-paper rounded-sm hover:bg-accent transition-colors"
            >
              Explore capabilities
              <FiArrowDownRight className="w-4 h-4" />
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center px-5 py-2.5 text-sm font-medium border border-paper-border bg-paper-elevated text-ink rounded-sm hover:border-ink transition-colors"
            >
              Contact me
            </motion.a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.36 }}
            className="flex items-center gap-5"
          >
            {socialLinks.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                whileHover={{ y: -2 }}
                className="inline-flex items-center gap-2 text-xs font-mono text-ink-muted hover:text-accent transition-colors"
              >
                <social.icon className="w-4 h-4" />
                <span>{social.label}</span>
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* Gallery-Print 4-Step Architecture Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.4, ease: EASE }}
          className="mt-14 sm:mt-16 gallery-plate rounded-sm p-5 sm:p-6"
        >
          <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-paper-border">
            <span className="font-mono text-xs text-ink-muted">
              system_architecture.flow
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-accent">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
              </span>
              End-to-End
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {pipelineStages.map((stage, idx) => (
              <motion.div
                key={stage.step}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.46 + idx * 0.08, ease: EASE }}
                className="flex items-start gap-3 group"
              >
                <span className="font-mono text-xs text-ink-subtle group-hover:text-ink transition-colors shrink-0 mt-0.5">
                  {stage.step}
                </span>
                <div>
                  <h2 className="text-sm font-semibold text-ink leading-snug">
                    {stage.title}
                  </h2>
                  <p className="font-mono text-xs text-ink-subtle mt-1">
                    {stage.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
