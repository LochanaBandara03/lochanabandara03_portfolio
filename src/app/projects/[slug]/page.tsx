import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { FiArrowLeft, FiArrowRight, FiArrowUpRight, FiGithub } from 'react-icons/fi'
import PageShell from '@/components/PageShell'
import { projects, getProjectBySlug } from '@/data/projects'

interface ProjectDetailProps {
  params: { slug: string }
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export function generateMetadata({ params }: ProjectDetailProps): Metadata {
  const project = getProjectBySlug(params.slug)
  if (!project) {
    return { title: 'Project Not Found' }
  }

  return {
    title: project.shortTitle,
    description: project.description,
    alternates: {
      canonical: `/projects/${project.slug}/`,
    },
    openGraph: {
      title: `${project.title} | Lochana Bandara`,
      description: project.description,
      url: `https://lochanabandara.com/projects/${project.slug}/`,
      images: [
        {
          url: project.image,
          width: 1376,
          height: 768,
          alt: project.title,
        },
      ],
    },
  }
}

export default function ProjectDetailPage({ params }: ProjectDetailProps) {
  const project = getProjectBySlug(params.slug)
  if (!project) {
    notFound()
  }

  const currentIdx = projects.findIndex((p) => p.slug === project.slug)
  const nextProject = projects[(currentIdx + 1) % projects.length]

  const projectLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareSourceCode',
    name: project.title,
    description: project.description,
    url: `https://lochanabandara.com/projects/${project.slug}/`,
    image: `https://lochanabandara.com${project.image}`,
    author: {
      '@type': 'Person',
      name: 'Lochana Bandara',
      url: 'https://lochanabandara.com',
    },
    keywords: project.tags.join(', '),
    ...(project.github ? { codeRepository: project.github } : {}),
  }

  return (
    <PageShell
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Projects', path: '/projects/' },
        { name: project.shortTitle, path: `/projects/${project.slug}/` },
      ]}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectLd) }}
      />

      <article className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 pt-10 pb-24">
        <div className="mb-8">
          <p className="font-mono text-xs text-ink-subtle mb-3">
            PROJECT {project.index} · {project.roleFocus.join(' · ')}
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl leading-[1.08] tracking-tight text-ink">
            {project.title}
          </h1>
          <p className="font-serif italic text-lg sm:text-xl text-ink-muted mt-3">
            {project.tagline}
          </p>
        </div>

        <div className="relative aspect-video gallery-plate rounded-sm overflow-hidden mb-10 bg-paper">
          <Image
            src={project.image}
            alt={project.title}
            fill
            priority
            className="object-cover mix-blend-multiply"
          />
        </div>

        <div className="grid md:grid-cols-12 gap-8 mb-12">
          <div className="md:col-span-8 space-y-5">
            <h2 className="font-mono text-xs uppercase tracking-wider text-ink-subtle">
              Overview
            </h2>
            {project.overview.map((paragraph) => (
              <p key={paragraph} className="text-base text-ink-muted leading-relaxed">
                {paragraph}
              </p>
            ))}

            <div className="pt-4">
              <h2 className="font-mono text-xs uppercase tracking-wider text-ink-subtle mb-4">
                Key Engineering Highlights
              </h2>
              <ul className="space-y-3">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm sm:text-base text-ink-muted leading-relaxed"
                  >
                    <span className="font-mono text-xs text-accent mt-1 shrink-0">→</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="md:col-span-4 space-y-6">
            <div className="gallery-plate rounded-sm p-5 space-y-4">
              <h2 className="font-mono text-xs uppercase tracking-wider text-ink-subtle">
                Tech Stack
              </h2>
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
                <div className="pt-4 border-t border-paper-border">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-mono text-xs text-ink hover:text-accent transition-colors"
                  >
                    <FiGithub className="w-4 h-4" />
                    <span>View source on GitHub</span>
                    <FiArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>

            <div className="gallery-plate rounded-sm p-5 space-y-3">
              <h2 className="font-mono text-xs uppercase tracking-wider text-ink-subtle">
                Architecture
              </h2>
              {project.architecture.map((layer) => (
                <div key={layer.label} className="pt-2 border-t border-paper-border first:border-t-0 first:pt-0">
                  <p className="font-mono text-[11px] text-ink font-medium">{layer.label}</p>
                  <p className="text-xs text-ink-muted leading-relaxed mt-1">{layer.detail}</p>
                </div>
              ))}
            </div>
          </aside>
        </div>

        <div className="pt-8 border-t border-paper-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <Link
            href="/projects/"
            className="inline-flex items-center gap-2 font-mono text-xs text-ink-muted hover:text-ink transition-colors"
          >
            <FiArrowLeft className="w-3.5 h-3.5" />
            <span>All engineering projects</span>
          </Link>

          <Link
            href={`/projects/${nextProject.slug}/`}
            className="inline-flex items-center gap-2 font-mono text-xs text-ink hover:text-accent transition-colors"
          >
            <span>Next: {nextProject.shortTitle}</span>
            <FiArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </article>
    </PageShell>
  )
}
