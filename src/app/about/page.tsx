import type { Metadata } from 'next'
import PageShell from '@/components/PageShell'
import About from '@/components/About'

export const metadata: Metadata = {
  title: 'About',
  description:
    'About Lochana Bandara — final-year B.Sc. (Hons) Computer Engineering undergraduate at University of Sri Jayewardenepura focusing on Forward Deployed, Data, and AI Engineering.',
  alternates: {
    canonical: '/about/',
  },
  openGraph: {
    title: 'About | Lochana Bandara',
    description:
      'Final-year Computer Engineering undergraduate at University of Sri Jayewardenepura building data pipelines, RAG systems, and deployed AI applications.',
    url: 'https://lochanabandara.com/about/',
  },
}

export default function AboutPage() {
  return (
    <PageShell
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about/' },
      ]}
    >
      <About />
    </PageShell>
  )
}
