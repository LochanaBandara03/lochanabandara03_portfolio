'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1] as const

const focusHighlights = [
  { label: 'Focus', value: 'Forward Deployed · Data · AI' },
  { label: 'Degree', value: 'B.Sc. (Hons) Computer Eng.' },
  { label: 'Location', value: 'Sri Lanka' },
]

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden py-24">
      {/* Subtle Sumi-e Mist & Pine Wash */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.32 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.1, ease: EASE }}
        className="pointer-events-none select-none absolute inset-x-0 bottom-0 z-0"
      >
        <Image
          src="/sumi-mist.jpg"
          alt=""
          width={1376}
          height={768}
          className="w-full max-w-4xl mx-auto h-auto mix-blend-multiply"
        />
      </motion.div>

      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8">
        {/* Vertical editorial marginalia */}
        <span
          aria-hidden="true"
          className="hidden xl:block vertical-marginalia font-mono text-[11px] tracking-[0.22em] text-ink-subtle opacity-55 absolute -left-10 top-0 select-none"
        >
          01 · INTRODUCTION
        </span>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="lg:col-span-5"
          >
            <p className="font-mono text-xs text-ink-subtle mb-3">01 / About</p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.6rem] leading-tight tracking-tight text-ink">
              From raw data pipelines to deployed intelligence.
            </h2>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.2, ease: EASE }}
              className="h-px w-20 bg-ink mt-6 origin-left"
            />

            {/* Sumi-e Stylized Portrait */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
              className="mt-8 mx-auto lg:mx-0 max-w-[290px] sm:max-w-[320px]"
            >
              <Image
                src="/lochana-sumie.jpg"
                alt="Lochana Bandara — sumi-e ink portrait"
                width={1024}
                height={1024}
                className="w-full h-auto mix-blend-multiply select-none"
              />
            </motion.div>
          </motion.div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
            className="lg:col-span-7 space-y-5"
          >
            <p className="text-base text-ink-muted leading-relaxed bg-paper/65 backdrop-blur-[1px]">
              I&apos;m a final-year Computer Engineering undergraduate at the Faculty of
              Engineering, University of Sri Jayewardenepura, focusing on{' '}
              <span className="text-ink font-medium">Forward Deployed Engineering</span>,{' '}
              <span className="text-ink font-medium">Data Engineering</span>, and{' '}
              <span className="text-ink font-medium">AI Engineering</span>.
            </p>

            <p className="text-base text-ink-muted leading-relaxed bg-paper/65 backdrop-blur-[1px]">
              My work sits at the intersection of scalable data infrastructure and applied
              machine learning — building clean ETL/ELT workflows, vector retrieval
              systems, and containerized APIs that solve real operational problems.
            </p>

            {/* Quick Snapshot Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              {focusHighlights.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.4, delay: 0.18 + idx * 0.06, ease: EASE }}
                  className="gallery-plate rounded-sm px-4 py-3"
                >
                  <p className="font-mono text-[11px] text-ink-subtle uppercase tracking-wider">
                    {item.label}
                  </p>
                  <p className="text-xs sm:text-sm font-medium text-ink mt-1">
                    {item.value}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Education Plate */}
            <motion.div
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2, ease: EASE }}
              className="gallery-plate gallery-plate-hover rounded-sm p-5 mt-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <h3 className="font-serif text-lg font-medium text-ink">
                    B.Sc. (Hons) in Computer Engineering
                  </h3>
                  <p className="text-sm text-ink-muted mt-0.5">
                    University of Sri Jayewardenepura, Sri Lanka
                  </p>
                </div>
                <span className="font-mono text-xs text-accent bg-accent-soft px-3 py-1 rounded-sm self-start sm:self-center">
                  2022 – 2026
                </span>
              </div>
            </motion.div>

            {/* Concise Q&A for AEO & AI Answer Engines */}
            <div className="pt-4 space-y-2.5">
              <p className="font-mono text-[11px] text-ink-subtle uppercase tracking-wider">
                Quick Answers
              </p>
              <details className="gallery-plate rounded-sm p-4 group">
                <summary className="cursor-pointer font-medium text-sm text-ink list-none flex items-center justify-between gap-2">
                  <span>What roles is Lochana Bandara targeting?</span>
                  <span className="font-mono text-xs text-ink-subtle group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="text-sm text-ink-muted leading-relaxed mt-2.5">
                  Lochana Bandara is targeting Forward Deployed Engineer, Data Engineer, and AI Engineer roles, focusing on production data pipelines, retrieval-augmented AI systems, and end-to-end software delivery.
                </p>
              </details>
              <details className="gallery-plate rounded-sm p-4 group">
                <summary className="cursor-pointer font-medium text-sm text-ink list-none flex items-center justify-between gap-2">
                  <span>What is Vouch AI and how does it work?</span>
                  <span className="font-mono text-xs text-ink-subtle group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="text-sm text-ink-muted leading-relaxed mt-2.5">
                  Vouch AI is a multi-agent procure-to-pay financial audit system built with LangGraph, FastAPI, pandas, FastEmbed, ChromaDB, and PostgreSQL. Deterministic rules detect anomalies with evidence, a compliance agent cites company policy clauses, and high-risk findings pause at a Postgres-checkpointed human review gate.
                </p>
              </details>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
