import type { Metadata } from 'next'
import PageShell from '@/components/PageShell'
import Skills from '@/components/Skills'

export const metadata: Metadata = {
  title: 'Skills & Capabilities',
  description:
    'Technical stack of Lochana Bandara across Data Engineering (SQL, PySpark, Kafka, dbt, Airflow), AI & ML (PyTorch, LangGraph, RAG, ChromaDB), and Forward Deployed Delivery.',
  alternates: {
    canonical: '/skills/',
  },
  openGraph: {
    title: 'Skills & Capabilities | Lochana Bandara',
    description:
      'Interactive capability overview across Data Engineering, AI/ML Systems, and Forward Deployed Engineering.',
    url: 'https://lochanabandara.com/skills/',
  },
}

export default function SkillsPage() {
  return (
    <PageShell
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Skills & Capabilities', path: '/skills/' },
      ]}
    >
      <Skills />
    </PageShell>
  )
}
