import type { Metadata } from 'next'
import PageShell from '@/components/PageShell'
import Projects from '@/components/Projects'

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Selected engineering projects by Lochana Bandara: Vouch AI multi-agent financial audit system, Constitution RAG Assistant, Smart Traffic Management, and LSTM Next Word Prediction.',
  alternates: {
    canonical: '/projects/',
  },
  openGraph: {
    title: 'Engineering Projects | Lochana Bandara',
    description:
      'Case studies in multi-agent AI workflows, retrieval-augmented generation, computer vision, and sequence modeling.',
    url: 'https://lochanabandara.com/projects/',
  },
}

export default function ProjectsPage() {
  return (
    <PageShell
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Projects', path: '/projects/' },
      ]}
    >
      <Projects />
    </PageShell>
  )
}
