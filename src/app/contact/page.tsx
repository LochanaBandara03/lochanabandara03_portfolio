import type { Metadata } from 'next'
import PageShell from '@/components/PageShell'
import Contact from '@/components/Contact'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Lochana Bandara for Forward Deployed Engineer, Data Engineer, and AI Engineer roles, collaborations, or technical inquiries.',
  alternates: {
    canonical: '/contact/',
  },
  openGraph: {
    title: 'Contact | Lochana Bandara',
    description:
      'Reach out directly to Lochana Bandara via email or the contact form.',
    url: 'https://lochanabandara.com/contact/',
  },
}

export default function ContactPage() {
  return (
    <PageShell
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Contact', path: '/contact/' },
      ]}
    >
      <Contact />
    </PageShell>
  )
}
