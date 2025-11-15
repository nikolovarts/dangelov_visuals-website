"use client"

import { useEffect, useState } from "react"
import clsx from "clsx"
import type { SectionLink } from "../App"
import { ThemeToggle } from "./ThemeToggle"

type SidebarProps = {
  sections: SectionLink[]
  activeSection: string
}

const scrollToSection = (id: string) => {
  const element = document.getElementById(id)
  if (element) {
    const headerHeight = 96
    const scrollPosition = element.getBoundingClientRect().top + window.pageYOffset - headerHeight
    window.scrollTo({
      top: scrollPosition,
      behavior: 'smooth',
    })
  }
}

export const Sidebar = ({ sections, activeSection }: SidebarProps) => {
  const [hoveredSection, setHoveredSection] = useState<string | null>(null)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight
      const documentHeight = document.documentElement.scrollHeight
      const scrollTop = window.scrollY
      
      // Calculate progress, ensuring it works even when documentHeight equals windowHeight
      const maxScroll = Math.max(documentHeight - windowHeight, 1)
      const progress = (scrollTop / maxScroll) * 100
      setScrollProgress(Math.min(100, Math.max(0, progress)))
    }

    // Use both scroll and wheel events for better tracking
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('wheel', handleScroll, { passive: true })
    handleScroll() // Initial calculation

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('wheel', handleScroll)
    }
  }, [])

  const activeIndex = sections.findIndex(section => section.id === activeSection)

  return (
    <aside className="hidden lg:block fixed left-0 top-0 h-screen w-20 z-40 pointer-events-none">
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center py-8 pointer-events-auto">
        {/* Scroll Progress Indicator */}
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-dusk-200/20 to-transparent dark:via-dusk-700/30">
          <div 
            className="absolute left-0 top-0 w-full bg-gradient-to-b from-blush-400 via-dusk-400 to-blush-400 transition-all duration-200 ease-out origin-top"
            style={{ 
              height: `${scrollProgress}%`,
              opacity: scrollProgress > 0.1 ? 1 : 0.3
            }}
          />
        </div>

        {/* Navigation Container */}
        <nav className="relative flex flex-col items-center gap-4 px-3 py-5 rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-white/50 dark:border-slate-700/50 shadow-lg">
          {/* Brand Logo */}
          <div className="relative mb-1">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blush-400/90 via-dusk-500/90 to-blush-500/90 text-white font-bold text-sm shadow-lg shadow-blush-400/30 dark:shadow-blush-500/20 transition-transform duration-300 hover:scale-110">
              DV
            </div>
            <div className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full bg-blush-400 border-2 border-white dark:border-slate-900 animate-pulse" />
          </div>

          {/* Navigation Items */}
          <div className="flex flex-col gap-1.5 relative">
            {/* Active Indicator Background */}
            <div 
              className={clsx(
                "absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-xl border",
                activeSection === 'hero'
                  ? "bg-gradient-to-br from-white/30 via-white/20 to-white/30 dark:from-white/20 dark:via-white/10 dark:to-white/20 border-white/40 dark:border-white/30"
                  : "bg-gradient-to-br from-blush-400/20 via-dusk-400/20 to-blush-400/20 dark:from-blush-500/10 dark:via-dusk-500/10 dark:to-blush-500/10 border-blush-300/30 dark:border-blush-500/20"
              )}
              style={{
                transform: `translateX(-50%) translateY(${activeIndex * 54}px)`,
                opacity: activeIndex >= 0 ? 1 : 0,
                transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s ease-out'
              }}
            />

            {sections.map(({ id, label, icon: Icon }, index) => {
              const isActive = activeSection === id
              const isHovered = hoveredSection === id
              const isHero = id === 'hero'

              return (
                <button
                  key={id}
                  onClick={() => scrollToSection(id)}
                  onMouseEnter={() => setHoveredSection(id)}
                  onMouseLeave={() => setHoveredSection(null)}
                  aria-label={`Navigate to ${label} section`}
                  aria-current={isActive ? 'page' : undefined}
                  className={clsx(
                    'relative flex items-center justify-center w-12 h-12 rounded-xl transition-colors duration-300 group',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blush-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900',
                    isActive
                      ? isHero
                        ? 'text-white dark:text-white'
                        : 'text-blush-500 dark:text-blush-300'
                      : 'text-slate-500 dark:text-slate-400 hover:text-dusk-600 dark:hover:text-dusk-300'
                  )}
                  style={{
                    transform: isActive ? 'scale(1.1)' : 'scale(1)',
                    transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), color 0.3s ease'
                  }}
                >
                  {/* Hero Section Special Highlight */}
                  {isHero && isActive && (
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/40 via-white/30 to-white/40 dark:from-white/30 dark:via-white/20 dark:to-white/30 blur-md" />
                  )}

                  {/* Icon */}
                  <Icon className={clsx(
                    'relative z-10 text-xl transition-all duration-300',
                    isActive && 'drop-shadow-sm',
                    isHero && isActive && 'drop-shadow-lg text-white dark:text-white'
                  )} />

                  {/* Active Glow Effect */}
                  {isActive && (
                    <div className={clsx(
                      'absolute inset-0 rounded-xl blur-sm',
                      isHero
                        ? 'bg-white/30 dark:bg-white/20 animate-pulse'
                        : 'bg-blush-400/10 dark:bg-blush-500/10 animate-pulse'
                    )} />
                  )}

                  {/* Hover Tooltip */}
                  <div className={clsx(
                    'absolute left-full ml-4 px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-slate-800 text-white text-xs font-medium whitespace-nowrap shadow-lg border border-slate-700/50 transition-all duration-200 pointer-events-none z-50',
                    'before:absolute before:right-full before:top-1/2 before:-translate-y-1/2 before:border-4 before:border-transparent before:border-r-slate-900 dark:before:border-r-slate-800',
                    isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2'
                  )}>
                    {label}
                  </div>

                  {/* Active Dot Indicator */}
                  {isActive && (
                    <div className={clsx(
                      'absolute -right-1 top-1/2 -translate-y-1/2 h-2 w-2 rounded-full shadow-sm animate-pulse',
                      isHero
                        ? 'bg-white shadow-white/70'
                        : 'bg-blush-400 dark:bg-blush-300 shadow-blush-400/50'
                    )} />
                  )}
                </button>
              )
            })}
          </div>

          {/* Divider */}
          <div className="w-8 h-px bg-gradient-to-r from-transparent via-slate-300 dark:via-slate-600 to-transparent my-1" />

          {/* Theme Toggle */}
          <div className="mt-1">
            <div className="relative">
              <ThemeToggle className="h-10 w-10 border-slate-200/50 dark:border-slate-700/50 bg-slate-50/50 dark:bg-slate-800/50 hover:bg-white dark:hover:bg-slate-800 hover:border-blush-300/50 dark:hover:border-blush-500/50" />
            </div>
          </div>
        </nav>

        {/* Bottom Decorative Element */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-1 h-16 bg-gradient-to-b from-transparent via-dusk-200/20 to-transparent dark:via-dusk-700/30" />
      </div>
    </aside>
  )
}
