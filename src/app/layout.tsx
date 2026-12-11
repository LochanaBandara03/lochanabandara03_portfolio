import type { Metadata } from 'next'
import { Newsreader, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const newsreader = Newsreader({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  weight: ['400', '500', '600'],
  variable: '--font-serif',
  display: 'swap',
  adjustFontFallback: false,
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
})

const siteUrl = 'https://lochanabandara.com'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Lochana Bandara — Forward Deployed, Data & AI Engineer',
    template: '%s | Lochana Bandara',
  },
  description:
    'Final-year Computer Engineering undergraduate at the University of Sri Jayewardenepura specializing in Forward Deployed Engineering, Data Engineering, and AI Engineering.',
  keywords: [
    'Lochana Bandara',
    'Forward Deployed Engineer',
    'Data Engineer',
    'AI Engineer',
    'Machine Learning Engineer',
    'Computer Engineering Sri Lanka',
    'University of Sri Jayewardenepura',
    'RAG',
    'LLM Systems',
    'Data Pipelines',
  ],
  authors: [{ name: 'Lochana Bandara', url: siteUrl }],
  creator: 'Lochana Bandara',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Lochana Bandara — Forward Deployed, Data & AI Engineer',
    description:
      'Engineering production data pipelines, RAG systems, and deployed AI applications. Final-year Computer Engineering undergraduate.',
    url: siteUrl,
    siteName: 'Lochana Bandara',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lochana Bandara — Forward Deployed, Data & AI Engineer',
    description:
      'Final-year Computer Engineering undergraduate focused on Forward Deployed, Data, and AI Engineering.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.svg',
    apple: '/apple-touch-icon.png',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
      name: 'Lochana Bandara',
      url: siteUrl,
      email: 'mailto:lochanadisala2003@gmail.com',
      jobTitle: 'Forward Deployed, Data & AI Engineer',
      description:
        'Final-year Computer Engineering undergraduate at the University of Sri Jayewardenepura focused on Data Engineering, AI Engineering, and Forward Deployed Engineering.',
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'University of Sri Jayewardenepura',
      },
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'LK',
      },
      sameAs: [
        'https://github.com/LochanaBandara03',
        'https://www.linkedin.com/in/lochana-bandara-51a723232/',
        'https://medium.com/@lochanabandara2003',
      ],
      knowsAbout: [
        'Data Engineering',
        'AI Engineering',
        'Forward Deployed Engineering',
        'Python',
        'SQL',
        'PySpark',
        'dbt',
        'Apache Airflow',
        'Retrieval-Augmented Generation',
        'Machine Learning',
        'FastAPI',
        'Docker',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: 'Lochana Bandara Portfolio',
      publisher: {
        '@id': `${siteUrl}/#person`,
      },
    },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${jakarta.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="font-sans bg-paper text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  )
}
