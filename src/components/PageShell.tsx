import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { FiArrowLeft } from 'react-icons/fi'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const SakuraCanvas = dynamic(() => import('@/components/SakuraCanvas'), { ssr: false })

export interface BreadcrumbItem {
  name: string
  path: string
}

interface PageShellProps {
  breadcrumbs: BreadcrumbItem[]
  children: ReactNode
}

const SITE_URL = 'https://lochanabandara.com'

export default function PageShell({ breadcrumbs, children }: PageShellProps) {
  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((crumb, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: crumb.name,
      item: `${SITE_URL}${crumb.path}`,
    })),
  }

  return (
    <div className="relative min-h-screen flex flex-col bg-paper text-ink washi-grain selection:bg-accent-soft selection:text-accent">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <SakuraCanvas />
      <Navbar />

      <main className="relative z-10 flex-1">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-7">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 font-mono text-xs text-ink-subtle"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 hover:text-ink transition-colors"
            >
              <FiArrowLeft className="w-3.5 h-3.5" />
              <span>Home</span>
            </Link>
            {breadcrumbs.slice(1).map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 2
              return (
                <span key={crumb.path} className="inline-flex items-center gap-2">
                  <span aria-hidden="true">/</span>
                  {isLast ? (
                    <span className="text-ink truncate max-w-[220px] sm:max-w-none">
                      {crumb.name}
                    </span>
                  ) : (
                    <Link href={crumb.path} className="hover:text-ink transition-colors">
                      {crumb.name}
                    </Link>
                  )}
                </span>
              )
            })}
          </nav>
        </div>

        <div className="[&>section]:pt-10 [&>section]:sm:pt-12">{children}</div>
      </main>

      <div className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute left-0 bottom-0 w-[220px] sm:w-[320px] opacity-75 z-0"
        >
          <Image
            src="/sakura-footer.jpg"
            alt=""
            width={1376}
            height={768}
            className="w-full h-auto mix-blend-multiply"
          />
        </div>
        <Footer />
      </div>
    </div>
  )
}
