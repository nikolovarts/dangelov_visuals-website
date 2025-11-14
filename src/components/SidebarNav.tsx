import type { IconType } from 'react-icons'
import clsx from 'clsx'
import { ThemeToggle } from './ThemeToggle'

export type SectionLink = {
  id: string
  label: string
  icon: IconType
}

type SidebarNavProps = {
  sections: SectionLink[]
  activeSection: string
}

const scrollToSection = (id: string) => {
  const element = document.getElementById(id)
  if (!element) return

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const topOffset = window.innerWidth >= 1024 ? 96 : 64
  const elementTop = element.getBoundingClientRect().top + window.scrollY - topOffset

  window.scrollTo({
    top: elementTop,
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
  })
}

export const SidebarNav = ({ sections, activeSection }: SidebarNavProps) => {
  return (
    <aside className="flex h-fit flex-col items-center gap-8 rounded-3xl border border-white/20 bg-white/70 p-6 shadow-soft backdrop-blur-lg dark:bg-slate-900/70 lg:min-w-[88px] lg:sticky lg:top-24">
      <div className="flex flex-col items-center gap-2 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blush-300/70 to-dusk-400/60 shadow-glow text-lg font-semibold text-ink/90 dark:text-white">
          dv
        </div>
        <p className="text-xs uppercase tracking-[0.3em] text-dusk-400 dark:text-white/70">
          reels
        </p>
      </div>

      <nav className="flex flex-col items-center gap-4">
        {sections.map(({ id, label, icon: Icon }) => {
          const isActive = activeSection === id
          return (
            <button
              key={id}
              onClick={() => scrollToSection(id)}
              aria-label={`Go to ${label}`}
              aria-controls={id}
              className={clsx(
                'flex h-12 w-12 items-center justify-center rounded-2xl border transition-all duration-300',
                isActive
                  ? 'border-blush-400 bg-white text-blush-500 shadow-glow dark:bg-slate-800 dark:text-blush-200'
                  : 'border-transparent bg-slate-100/60 text-slate-500 hover:-translate-y-0.5 hover:bg-white hover:text-dusk-600 dark:bg-slate-800/60 dark:text-slate-300',
              )}
            >
              <Icon className="text-xl" />
            </button>
          )
        })}
      </nav>

      <ThemeToggle />
    </aside>
  )
}


