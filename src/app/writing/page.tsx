import type { Metadata } from 'next'
import PageShell from '@/components/PageShell'
import Blog from '@/components/Blog'

export const metadata: Metadata = {
  title: 'Technical Writing',
  description:
    'Technical articles by Lochana Bandara on Retrieval-Augmented Generation (RAG), Data Structures & Algorithms, and AI-assisted learning workflows on Medium.',
  alternates: {
    canonical: '/writing/',
  },
  openGraph: {
    title: 'Technical Writing | Lochana Bandara',
    description:
      'Articles on RAG pipelines, algorithms, and applied AI engineering published on Medium.',
    url: 'https://lochanabandara.com/writing/',
  },
}

export default function WritingPage() {
  return (
    <PageShell
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Writing', path: '/writing/' },
      ]}
    >
      <Blog />
    </PageShell>
  )
}
