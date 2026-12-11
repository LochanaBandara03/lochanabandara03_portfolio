'use client'

import Image from 'next/image'
import Link from 'next/link'
import { m } from 'framer-motion'
import { FiGithub, FiArrowUpRight, FiArrowRight } from 'react-icons/fi'
import { projects } from '@/data/projects'

const EASE = [0.22, 1, 0.36, 1] as const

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

        <m.div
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
              modeling, with an upcoming end-to-end data pipeline case study.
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
        </m.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, idx) => (
            <m.article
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
                  sizes="(max-width: 768px) 100vw, 50vw"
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

                  <div className="pt-3 border-t border-paper-border flex items-center justify-between gap-4">
                    <Link
                      href={`/projects/${project.slug}/`}
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-ink hover:text-accent transition-colors"
                    >
                      <span>Case study</span>
                      <FiArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted hover:text-accent transition-colors"
                      >
                        <FiGithub className="w-3.5 h-3.5" />
                        <span>Repository</span>
                        <FiArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </m.article>
          ))}
        </div>
      </div>
    </section>
  )
}
