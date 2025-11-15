import { useEffect, useState } from 'react'
import { FiFilm, FiHome, FiMail, FiUser, FiVideo } from 'react-icons/fi'
import type { IconType } from 'react-icons'
import { TopNav } from './components/TopNav'
import { Sidebar } from './components/Sidebar'
import { Hero } from './components/Hero'
import { AboutSection } from './components/AboutSection'
import { PortfolioGallery } from '@/components/ui/portfolio-gallery'
import { ServicesSection } from './components/ServicesSection'
import { ContactSection } from './components/ContactSection'

export type SectionLink = {
  id: string
  label: string
  icon: IconType
}

const sections: SectionLink[] = [
  { id: 'hero', label: 'Hero', icon: FiHome },
  { id: 'about', label: 'About', icon: FiUser },
  { id: 'projects', label: 'Projects', icon: FiFilm },
  { id: 'services', label: 'Services', icon: FiVideo },
  { id: 'contact', label: 'Contact', icon: FiMail },
]

function App() {
  const [activeSection, setActiveSection] = useState(sections[0].id)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      {
        threshold: 0.4,
        rootMargin: '-15% 0px -15% 0px',
      },
    )

    sections.forEach((section) => {
      const element = document.getElementById(section.id)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen bg-transparent text-ink dark:text-white">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-b from-mist via-white to-white dark:from-ink dark:via-[#0c1018] dark:to-[#05060a]" />
      <TopNav sections={sections} activeSection={activeSection} />
      <Sidebar sections={sections} activeSection={activeSection} />

      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 pb-24 pt-8 sm:px-6 lg:flex-row lg:items-start lg:gap-12 lg:pl-28 lg:pr-10 lg:pt-20">
        <main className="flex-1 space-y-12 sm:space-y-16">
          <Hero />
          <AboutSection />
          <PortfolioGallery />
          <ServicesSection />
          <ContactSection />
          <footer className="pb-6 pt-12 text-center text-xs uppercase tracking-[0.4em] text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} dangelov.visuals — indie cinematographer
          </footer>
        </main>
      </div>
    </div>
  )
}

export default App
