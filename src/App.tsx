import { useEffect, useState } from 'react'
import { ReactLenis } from 'lenis/react'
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
  { id: 'hero', label: 'Home', icon: FiHome },
  { id: 'about', label: 'About', icon: FiUser },
  { id: 'projects', label: 'Projects', icon: FiFilm },
  { id: 'services', label: 'Services', icon: FiVideo },
  { id: 'contact', label: 'Contact', icon: FiMail },
]

function App() {
  const [activeSection, setActiveSection] = useState(sections[0].id)

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout> | null = null
    
    const observer = new IntersectionObserver(
      (entries) => {
        // Sort entries by intersection ratio to handle overlapping sections
        const sortedEntries = [...entries].sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        
        // Debounce the active section change to prevent rapid shifting
        if (timeoutId) {
          clearTimeout(timeoutId)
        }
        
        timeoutId = setTimeout(() => {
          sortedEntries.forEach((entry) => {
            if (entry.isIntersecting && entry.intersectionRatio > 0.15) {
              setActiveSection(entry.target.id)
            }
          })
        }, 100) // 100ms debounce
      },
      {
        threshold: [0, 0.15, 0.3, 0.5, 0.7, 1.0],
        rootMargin: '-15% 0px -15% 0px',
      },
    )

    // Observe all sections
    sections.forEach((section) => {
      const element = document.getElementById(section.id)
      if (element) observer.observe(element)
    })

    // Set initial active section to hero if at top of page
    const checkInitialSection = () => {
      if (window.scrollY < 100) {
        setActiveSection('hero')
      }
    }
    checkInitialSection()

    return () => {
      if (timeoutId) clearTimeout(timeoutId)
      observer.disconnect()
    }
  }, [])

  return (
    <ReactLenis root>
      <div className="min-h-screen bg-transparent text-ink dark:text-white">
        <div className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-b from-mist via-white to-white dark:from-ink dark:via-[#0c1018] dark:to-[#05060a]" />
        <TopNav sections={sections} activeSection={activeSection} />
        <Sidebar sections={sections} activeSection={activeSection} />

        <main className="flex flex-col">
          <Hero />
          <AboutSection />
          <PortfolioGallery />
          <ServicesSection />
          <ContactSection />
          <footer className="w-full py-16 text-center text-xs uppercase tracking-[0.4em] text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} dangelov.visuals — indie cinematographer
          </footer>
        </main>
      </div>
    </ReactLenis>
  )
}

export default App
