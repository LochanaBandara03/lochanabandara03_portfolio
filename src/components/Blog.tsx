'use client'

import Image from 'next/image'
import { m } from 'framer-motion'
import { FiArrowUpRight } from 'react-icons/fi'

const EASE = [0.22, 1, 0.36, 1] as const

const blogPosts = [
  {
    title: 'What is RAG? A Super Simple Explanation for Beginners',
    description:
      "Explain RAG in simple terms, show how it works, and give you real-world examples of where it's used.",
    image: '/blog/rag-article.jpg',
    date: 'March 17, 2025',
    link: 'https://medium.com/@lochanabandara2003/what-is-rag-a-super-simple-explanation-for-beginners-faf4904e164e',
  },
  {
    title: 'How to Become an Expert in Data Structures and Algorithms',
    description:
      'Data structures organize data efficiently, making programs faster and more effective.',
    image: '/blog/dsa-article.jpg',
    date: 'October 30, 2024',
    link: 'https://medium.com/@lochanabandara2003/how-to-become-an-expert-in-data-structures-and-algorithms-896e74a745a3',
  },
  {
    title: 'Best supporter of Students - NotebookLM',
    description:
      'NotebookLM with Gemini 1.5 enhances studying with smart organization, AI search, and collaboration tools.',
    image: '/blog/notebooklm-article.jpg',
    date: 'June 15, 2024',
    link: 'https://medium.com/@lochanabandara2003/best-supporter-of-students-notebooklm-baadf3eea425',
  },
]

export default function Blog() {
  return (
    <section id="blog" className="relative py-24">
      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8">
        {/* Vertical editorial marginalia */}
        <span
          aria-hidden="true"
          className="hidden xl:block vertical-marginalia font-mono text-[11px] tracking-[0.22em] text-ink-subtle opacity-55 absolute -left-10 top-0 select-none"
        >
          04 · WRITING
        </span>

        <m.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12"
        >
          <div>
            <p className="font-mono text-xs text-ink-subtle mb-3">04 / Writing</p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.6rem] tracking-tight text-ink">
              Articles on Medium
            </h2>
          </div>
          <a
            href="https://medium.com/@lochanabandara2003"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted hover:text-accent transition-colors group"
          >
            All articles on Medium
            <FiArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </m.div>

        <div className="grid md:grid-cols-3 gap-6">
          {blogPosts.map((post, idx) => (
            <m.a
              key={post.title}
              href={post.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE }}
              whileHover={{ y: -4 }}
              className="group relative gallery-plate gallery-plate-hover rounded-sm overflow-hidden flex flex-col"
            >
              <div className="relative aspect-video bg-paper overflow-hidden border-b border-paper-border">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-500 ease-out"
                />
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="font-mono text-xs text-ink-subtle mb-2">
                    {post.date}
                  </p>
                  <h3 className="font-serif text-lg font-medium text-ink group-hover:text-accent transition-colors leading-snug mb-2 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed line-clamp-2">
                    {post.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-paper-border inline-flex items-center gap-1 font-mono text-xs text-ink group-hover:text-accent transition-colors">
                  <span>Read article</span>
                  <FiArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            </m.a>
          ))}
        </div>
      </div>
    </section>
  )
}
