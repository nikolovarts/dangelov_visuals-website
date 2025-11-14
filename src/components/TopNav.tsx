import { useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'
import clsx from 'clsx'
import type { SectionLink } from './SidebarNav'
import { ThemeToggle } from './ThemeToggle'

type TopNavProps = {
  sections: SectionLink[]
  activeSection: string
}

const scrollToSection = (id: string, onComplete?: () => void) => {
  const element = document.getElementById(id)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    onComplete?.()
  }
}

export const TopNav = ({ sections, activeSection }: TopNavProps) => {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-white/30 bg-white/80 backdrop-blur dark:bg-slate-950/80 lg:hidden">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blush-200/80 to-dusk-400/80 text-base font-semibold text-ink/90 dark:text-white">
            dv
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.4em] text-dusk-400 dark:text-white/70">
              dangelov.visuals
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Indie cinematographer</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setOpen((prev) => !prev)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-white/70 text-dusk-600 shadow-soft transition hover:-translate-y-0.5 dark:bg-slate-900/60 dark:text-white"
          >
            {open ? <FiX className="text-xl" /> : <FiMenu className="text-xl" />}
          </button>
        </div>
      </div>

      <nav
        className={clsx(
          'overflow-hidden border-t border-white/20 transition-all dark:border-white/10',
          open ? 'max-h-60' : 'max-h-0',
        )}
      >
        <ul className="space-y-1 bg-white/90 px-4 pb-4 pt-2 text-sm font-medium text-slate-600 backdrop-blur dark:bg-slate-950/80 dark:text-white">
          {sections.map(({ id, label }) => {
            const isActive = id === activeSection
            return (
              <li key={id}>
                <button
                  onClick={() => scrollToSection(id, () => setOpen(false))}
                  className={clsx(
                    'flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left transition',
                    isActive
                      ? 'bg-gradient-to-r from-dusk-600/10 to-blush-400/40 text-dusk-700 dark:text-white'
                      : 'text-slate-500 hover:bg-white dark:text-slate-300 dark:hover:bg-slate-900',
                  )}
                >
                  <span>{label}</span>
                  <span className="text-xs uppercase tracking-[0.2em] text-slate-400">
                    /
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </nav>
    </header>
  )
}


