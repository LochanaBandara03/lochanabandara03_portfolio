import type { Metadata } from 'next'
import { Newsreader, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import MotionProvider from '@/components/MotionProvider'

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
    'Final-year Computer Engineering student at USJ building production data pipelines, RAG systems, and Forward Deployed AI applications.',
  keywords: [
    'Lochana Bandara',
    'Forward Deployed Engineer',
    'Data Engineer',
    'AI Engineer',
    'Machine Learning Engineer',
    'Vouch AI',
    'Computer Engineering Sri Lanka',
    'University of Sri Jayewardenepura',
    'RAG',
    'LangGraph',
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
      'Engineering production data pipelines, multi-agent LangGraph workflows, and deployed AI applications.',
    url: siteUrl,
    siteName: 'Lochana Bandara',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/sakura-branch.jpg',
        width: 1376,
        height: 768,
        alt: 'Lochana Bandara — Forward Deployed, Data & AI Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lochana Bandara — Forward Deployed, Data & AI Engineer',
    description:
      'Final-year Computer Engineering undergraduate focused on Forward Deployed, Data, and AI Engineering.',
    images: ['/sakura-branch.jpg'],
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
        'Final-year Computer Engineering undergraduate at the University of Sri Jayewardenepura focused on Forward Deployed Engineering, Data Engineering, and AI Engineering.',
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
        'Forward Deployed Engineering',
        'Data Engineering',
        'AI Engineering',
        'Python',
        'SQL',
        'PySpark',
        'dbt',
        'Apache Airflow',
        'LangGraph',
        'Retrieval-Augmented Generation',
        'FastAPI',
        'Docker',
      ],
    },
    {
      '@type': 'ProfilePage',
      '@id': `${siteUrl}/#profilepage`,
      url: siteUrl,
      name: 'Lochana Bandara — Forward Deployed, Data & AI Engineer',
      mainEntity: { '@id': `${siteUrl}/#person` },
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: 'Lochana Bandara Portfolio',
      publisher: { '@id': `${siteUrl}/#person` },
    },
    {
      '@type': 'ItemList',
      '@id': `${siteUrl}/#projects`,
      name: 'Featured Engineering Projects',
      itemListElement: [
        {
          '@type': 'SoftwareSourceCode',
          position: 1,
          name: 'Vouch AI — Multi-Agent Financial Audit System',
          description:
            'LangGraph procure-to-pay audit workflow combining deterministic pandas rule detection with local FastEmbed + Chroma policy citation and Postgres-checkpointed human-in-the-loop review gates.',
          codeRepository: 'https://github.com/LochanaBandara03/Vouch-AI',
          programmingLanguage: ['Python', 'TypeScript', 'SQL'],
          author: { '@id': `${siteUrl}/#person` },
        },
        {
          '@type': 'CreativeWork',
          position: 2,
          name: 'RAG-Based AI Assistant on Constitution of Sri Lanka',
          description:
            'Retrieval-augmented AI assistant delivering source-backed answers to constitutional and legal questions using LangChain, ChromaDB, LLaMA 3.2, and Ollama.',
          author: { '@id': `${siteUrl}/#person` },
        },
        {
          '@type': 'SoftwareSourceCode',
          position: 3,
          name: 'Smart Traffic Light Management System',
          description:
            'Real-time AI traffic control system using YOLOv5 computer vision and machine learning to reduce urban intersection congestion.',
          codeRepository: 'https://github.com/LochanaBandara03/Traffic-management-system',
          programmingLanguage: 'Python',
          author: { '@id': `${siteUrl}/#person` },
        },
        {
          '@type': 'CreativeWork',
          position: 4,
          name: 'LSTM-Based Next Word Prediction System',
          description:
            'Context-aware next-word prediction system trained on Shakespeare using TensorFlow LSTM/GRU, NLTK, and Streamlit.',
          author: { '@id': `${siteUrl}/#person` },
        },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${siteUrl}/#faq`,
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What roles is Lochana Bandara targeting?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Lochana Bandara is targeting Forward Deployed Engineer, Data Engineer, and AI Engineer roles, focusing on production data pipelines, retrieval-augmented AI systems, and end-to-end software delivery.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is Lochana Bandara’s academic background?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'He is a final-year B.Sc. (Hons) Computer Engineering undergraduate at the Faculty of Engineering, University of Sri Jayewardenepura, Sri Lanka (2022–2026).',
          },
        },
        {
          '@type': 'Question',
          name: 'What is Vouch AI and how does it work?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Vouch AI is a multi-agent procure-to-pay financial audit system built with LangGraph, FastAPI, pandas, FastEmbed, ChromaDB, and PostgreSQL. Deterministic rules detect anomalies with evidence, a compliance agent cites company policy clauses, and high-risk findings pause at a Postgres-checkpointed human review gate.',
          },
        },
      ],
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
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  )
}
