'use client'

import Image from 'next/image'
import { m } from 'framer-motion'
import { FiCalendar, FiMonitor } from 'react-icons/fi'

const EASE = [0.22, 1, 0.36, 1] as const

const workshops = [
  {
    index: '01',
    title: "Can Machines See? Let's Find Out!",
    series: 'Project Jake · JAKE 360 (Day 03)',
    role: 'Speaker',
    date: 'October 20, 2026',
    format: 'Online · FOE, USJ',
    description:
      'An interactive session teaching the fundamentals of Machine Learning and how machines learn to see and interpret visual data, connecting core ML workflows with practical computer vision.',
    image: '/workshops/can-machines-see.jpg',
    tags: ['Machine Learning', 'Computer Vision', 'Project Jake', 'Technical Workshop'],
  },
]

export default function Workshops() {
  return (
    <section id="workshops" className="relative py-24">
      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8">
        {/* Vertical editorial marginalia */}
        <span
          aria-hidden="true"
          className="hidden xl:block vertical-marginalia font-mono text-[11px] tracking-[0.22em] text-ink-subtle opacity-55 absolute -left-10 top-0 select-none"
        >
          05 · WORKSHOPS
        </span>

        <m.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="mb-12"
        >
          <p className="font-mono text-xs text-ink-subtle mb-3">05 / Workshops</p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.6rem] tracking-tight text-ink">
            Talks &amp; Technical Sessions
          </h2>
          <p className="text-base text-ink-muted mt-3 max-w-xl">
            Community sessions and hands-on workshops sharing practical machine learning,
            computer vision, and engineering foundations.
          </p>
        </m.div>

        <div className="grid gap-6">
          {workshops.map((workshop, idx) => (
            <m.article
              key={workshop.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE }}
              whileHover={{ y: -4 }}
              className="group relative gallery-plate gallery-plate-hover rounded-sm overflow-hidden grid md:grid-cols-12"
            >
              {/* Ink-sweep top hairline */}
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 h-[2px] w-0 bg-ink group-hover:w-full transition-all duration-300 ease-out z-20"
              />

              <div className="relative aspect-video md:aspect-auto md:min-h-[220px] md:col-span-5 bg-paper overflow-hidden border-b md:border-b-0 md:border-r border-paper-border">
                <Image
                  src={workshop.image}
                  alt={workshop.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 42vw"
                  className="object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-500 ease-out"
                />
              </div>

              <div className="p-6 sm:p-8 md:col-span-7 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-ink-subtle mb-3">
                    <span>WORKSHOP {workshop.index}</span>
                    <span className="inline-flex items-center gap-1.5">
                      <FiCalendar className="w-3 h-3" />
                      {workshop.date}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <FiMonitor className="w-3 h-3" />
                      {workshop.format}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl font-medium text-ink leading-snug mb-1.5">
                    {workshop.title}
                  </h3>
                  <p className="font-mono text-xs text-accent mb-3">
                    {workshop.series} · {workshop.role}
                  </p>
                  <p className="text-sm text-ink-muted leading-relaxed mb-5">
                    {workshop.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-paper-border">
                  {workshop.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[11px] px-2 py-0.5 rounded-sm bg-paper border border-paper-border text-ink"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </m.article>
          ))}
        </div>
      </div>
    </section>
  )
}
