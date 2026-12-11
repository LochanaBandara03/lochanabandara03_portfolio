'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { FiGithub, FiArrowUpRight } from 'react-icons/fi'

const EASE = [0.22, 1, 0.36, 1] as const

const projects = [
  {
    index: '01',
    title: 'Vouch AI — Multi-Agent Financial Audit System',
    description:
      'LangGraph procure-to-pay audit workflow combining deterministic pandas rule detection with local FastEmbed + Chroma policy citation and Postgres-checkpointed human-in-the-loop review gates.',
    image: '/projects/vouch-ai.jpg',
    tags: [
      'LangGraph',
      'FastAPI',
      'PostgreSQL',
      'pandas',
      'FastEmbed',
      'ChromaDB',
      'Next.js 15',
      'Supabase',
    ],
    github: 'https://github.com/LochanaBandara03/Vouch-AI',
  },
  {
    index: '02',
    title: 'RAG-Based AI Assistant on Constitution of Sri Lanka',
    description:
      'Built a retrieval-augmented AI assistant delivering source-backed answers to complex constitutional and legal questions without manually reading entire legal documents.',
    image: '/projects/rag-constitution.jpg',
    tags: ['RAG', 'LangChain', 'ChromaDB', 'LLaMA 3.2', 'Ollama'],
    github: '',
  },
  {
    index: '03',
    title: 'Smart Traffic Light Management System',
    description:
      'Engineered a real-time AI traffic control system using computer vision and machine learning to reduce urban intersection congestion through dynamic signal timing.',
    image: '/projects/traffic-management.jpg',
    tags: ['YOLOv5', 'Computer Vision', 'Machine Learning', 'Python', 'PyQt5', 'Streamlit'],
    github: 'https://github.com/LochanaBandara03/Traffic-management-system',
  },
  {
    index: '04',
    title: 'LSTM-Based Next Word Prediction System',
    description:
      "Trained LSTM and GRU sequence models on Shakespeare's Hamlet for context-aware next-word prediction with NLTK preprocessing and an interactive Streamlit interface.",
    image: '/projects/lstm-prediction.jpg',
    tags: ['TensorFlow', 'LSTM / GRU', 'Python', 'NLTK', 'Streamlit', 'NumPy'],
    github: '',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="relative py-24">
      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8">
        {/* Vertical editorial marginalia */}
        <span
          aria-hidden="true"
          className="hidden xl:block vertical-marginalia font-mono text-[11px] tracking-[0.22em] text-ink-subtle opacity-55 absolute -left-10 top-0 select-none"
        >
          03 · SELECTED WORK
        </span>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12"
        >
          <div>
            <p className="font-mono text-xs text-ink-subtle mb-3">03 / Selected Work</p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.6rem] tracking-tight text-ink">
              Engineering Projects
            </h2>
            <p className="text-base text-ink-muted mt-3 max-w-xl">
              Multi-agent AI workflows, retrieval systems, computer vision, and sequence
              modeling — with an upcoming end-to-end data pipeline case study.
            </p>
          </div>
          <a
            href="https://github.com/LochanaBandara03"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted hover:text-accent transition-colors group shrink-0"
          >
            More on GitHub
            <FiArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, idx) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE }}
              whileHover={{ y: -4 }}
              className="group relative gallery-plate gallery-plate-hover rounded-sm overflow-hidden flex flex-col"
            >
              {/* Ink-sweep top hairline */}
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 h-[2px] w-0 bg-ink group-hover:w-full transition-all duration-300 ease-out z-20"
              />

              <div className="relative aspect-video bg-paper overflow-hidden border-b border-paper-border">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-500 ease-out"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="font-mono text-[11px] text-ink-subtle mb-2">
                    PROJECT {project.index}
                  </p>
                  <h3 className="font-serif text-xl font-medium text-ink leading-snug mb-2.5">
                    {project.title}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed mb-5">
                    {project.description}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[11px] px-2 py-0.5 rounded-sm bg-paper border border-paper-border text-ink"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {project.github && (
                    <div className="pt-3 border-t border-paper-border">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-ink hover:text-accent transition-colors"
                      >
                        <FiGithub className="w-3.5 h-3.5" />
                        <span>View repository</span>
                        <FiArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
