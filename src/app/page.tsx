import Image from 'next/image'
import dynamic from 'next/dynamic'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Skills from '@/components/Skills'
import Projects from '@/components/Projects'
import Blog from '@/components/Blog'
import Workshops from '@/components/Workshops'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import SumiBrushDivider from '@/components/SumiBrushDivider'

const SakuraCanvas = dynamic(() => import('@/components/SakuraCanvas'), { ssr: false })

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col bg-paper text-ink washi-grain">
      <SakuraCanvas />
      <Navbar />
      <main className="relative z-10 flex-1">
        <Hero />
        <div className="cv-section">
          <SumiBrushDivider />
          <About />
        </div>
        <div className="cv-section">
          <SumiBrushDivider />
          <Skills />
        </div>
        <div className="cv-section">
          <SumiBrushDivider />
          <Projects />
        </div>
        <div className="cv-section">
          <SumiBrushDivider />
          <Blog />
        </div>
        <div className="cv-section">
          <SumiBrushDivider />
          <Workshops />
        </div>
        <SumiBrushDivider />

        {/* Shared lower wrapper so the bottom Sakura twig spans Contact & Footer cleanly */}
        <div className="relative overflow-hidden cv-section">
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute left-0 bottom-0 w-[260px] sm:w-[380px] lg:w-[460px] opacity-85 z-0"
          >
            <Image
              src="/sakura-footer.jpg"
              alt=""
              width={1376}
              height={768}
              className="w-full h-auto mix-blend-multiply"
            />
          </div>
          <Contact />
          <Footer />
        </div>
      </main>
    </div>
  )
}
