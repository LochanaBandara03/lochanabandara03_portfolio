import type { Metadata } from 'next'
import PageShell from '@/components/PageShell'
import Workshops from '@/components/Workshops'

export const metadata: Metadata = {
  title: 'Workshops',
  description:
    "Technical workshops and talks by Lochana Bandara, including 'Can Machines See? Let's Find Out!' with Project Jake at University of Sri Jayewardenepura.",
  alternates: {
    canonical: '/workshops/',
  },
  openGraph: {
    title: 'Workshops & Talks | Lochana Bandara',
    description:
      "Community workshops and technical sessions on Computer Vision and AI, including Project Jake's Can Machines See? session.",
    url: 'https://lochanabandara.com/workshops/',
    images: [
      {
        url: '/workshops/can-machines-see.jpg',
        width: 1376,
        height: 768,
        alt: "Can Machines See? Let's Find Out! — Workshop by Lochana Bandara",
      },
    ],
  },
}

export default function WorkshopsPage() {
  return (
    <PageShell
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Workshops', path: '/workshops/' },
      ]}
    >
      <Workshops />
    </PageShell>
  )
}
