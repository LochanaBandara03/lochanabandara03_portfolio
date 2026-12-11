'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1] as const

type RoleLens = 'ALL' | 'FDE' | 'DATA' | 'AI'

const roleFilters: { id: RoleLens; label: string }[] = [
  { id: 'ALL', label: 'All Capabilities' },
  { id: 'FDE', label: 'Forward Deployed' },
  { id: 'DATA', label: 'Data Engineer' },
  { id: 'AI', label: 'AI Engineer' },
]

const skillDomains = [
  {
    code: '01 · DATA',
    primaryFor: ['DATA', 'FDE'] as RoleLens[],
    title: 'Data Engineering & Warehousing',
    summary:
      'Designing batch and streaming pipelines, dimensional models, and analytical storage.',
    items: [
      'Python',
      'SQL',
      'PySpark',
      'dbt',
      'Apache Airflow',
      'Dagster',
      'Apache Kafka',
      'DuckDB',
      'PostgreSQL',
      'MongoDB',
      'ETL / ELT',
      'Data Modeling',
    ],
  },
  {
    code: '02 · AI / ML',
    primaryFor: ['AI', 'FDE'] as RoleLens[],
    title: 'AI & Machine Learning Engineering',
    summary:
      'Building retrieval-augmented generation, agentic workflows, and reproducible ML pipelines.',
    items: [
      'PyTorch',
      'TensorFlow',
      'Scikit-learn',
      'LangChain',
      'LangGraph',
      'RAG & Hybrid Search',
      'ChromaDB / pgvector',
      'Hugging Face',
      'Ollama / vLLM',
      'MLflow',
      'Eval & Guardrails',
    ],
  },
  {
    code: '03 · DEPLOY',
    primaryFor: ['FDE', 'DATA', 'AI'] as RoleLens[],
    title: 'Forward Deployed & Production Systems',
    summary:
      'Shipping resilient backend services, rapid prototypes, and containerized deployments.',
    items: [
      'FastAPI',
      'Docker',
      'Kubernetes Basics',
      'GitHub Actions CI/CD',
      'Linux',
      'REST & GraphQL',
      'Next.js',
      'TypeScript',
      'Streamlit',
      'Observability',
    ],
  },
  {
    code: '04 · CORE',
    primaryFor: ['DATA', 'AI'] as RoleLens[],
    title: 'Computer Engineering Foundations',
    summary:
      'Strong algorithmic, systems, and applied computer vision / NLP fundamentals.',
    items: [
      'C++',
      'MATLAB',
      'Data Structures & Algorithms',
      'OpenCV / YOLO',
      'NLP',
      'System Design',
      'Git',
    ],
  },
]

export default function Skills() {
  const [activeLens, setActiveLens] = useState<RoleLens>('ALL')

  // Keep all 4 stacks 100% readable; reorder primary stacks to the top for the selected role
  const orderedDomains = useMemo(() => {
    if (activeLens === 'ALL') return skillDomains
    return [...skillDomains].sort((a, b) => {
      const aPrimary = a.primaryFor.includes(activeLens) ? 0 : 1
      const bPrimary = b.primaryFor.includes(activeLens) ? 0 : 1
      return aPrimary - bPrimary
    })
  }, [activeLens])

  return (
    <section id="skills" className="relative py-24">
      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8">
        {/* Vertical editorial marginalia */}
        <span
          aria-hidden="true"
          className="hidden xl:block vertical-marginalia font-mono text-[11px] tracking-[0.22em] text-ink-subtle opacity-55 absolute -left-10 top-0 select-none"
        >
          02 · CAPABILITIES
        </span>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12"
        >
          <div>
            <p className="font-mono text-xs text-ink-subtle mb-3">02 / Capabilities</p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.6rem] tracking-tight text-ink">
              Technical Stack &amp; Focus Areas
            </h2>
            <p className="text-base text-ink-muted mt-3 max-w-xl">
              Aligned around Forward Deployed, Data, and AI Engineering — from raw
              ingestion and lakehouse modeling to LLM serving and production APIs.
            </p>
          </div>

          {/* Interactive Role Lens */}
          <div
            role="tablist"
            aria-label="Prioritize capabilities by target role"
            className="inline-flex flex-wrap gap-1 p-1 rounded-sm bg-paper-recessed/70 border border-paper-border self-start"
          >
            {roleFilters.map((filter) => {
              const isActive = activeLens === filter.id
              return (
                <button
                  key={filter.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveLens(filter.id)}
                  className={`relative px-3.5 py-1.5 rounded-sm font-mono text-xs transition-colors ${
                    isActive ? 'text-paper' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeRolePlate"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-sm bg-ink"
                    />
                  )}
                  <span className="relative z-10">{filter.label}</span>
                </button>
              )
            })}
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {orderedDomains.map((domain, idx) => {
            const isPrimary = activeLens !== 'ALL' && domain.primaryFor.includes(activeLens)
            return (
              <motion.div
                key={domain.code}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  layout: { type: 'spring', stiffness: 280, damping: 28 },
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: EASE,
                }}
                whileHover={{ y: -3 }}
                className={`group relative gallery-plate gallery-plate-hover rounded-sm p-6 sm:p-7 flex flex-col justify-between overflow-hidden ${
                  isPrimary ? 'border-accent/60' : ''
                }`}
              >
                {/* Ink-sweep top hairline */}
                <span
                  aria-hidden="true"
                  className={`absolute top-0 left-0 h-[2px] transition-all duration-300 ease-out ${
                    isPrimary ? 'w-full bg-accent' : 'w-0 bg-ink group-hover:w-full'
                  }`}
                />

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs text-accent font-medium">
                      {domain.code}
                    </span>
                    {isPrimary && (
                      <span className="font-mono text-[11px] text-accent bg-accent-soft px-2 py-0.5 rounded-sm">
                        Core for {roleFilters.find((r) => r.id === activeLens)?.label}
                      </span>
                    )}
                  </div>
                  <h3 className="font-serif text-xl font-medium text-ink mb-2">
                    {domain.title}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed mb-5">
                    {domain.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {domain.items.map((tech) => (
                    <motion.span
                      key={tech}
                      whileHover={{ y: -1 }}
                      transition={{ duration: 0.15 }}
                      className="font-mono text-xs px-2.5 py-1 rounded-sm bg-paper border border-paper-border text-ink hover:border-ink transition-colors"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
