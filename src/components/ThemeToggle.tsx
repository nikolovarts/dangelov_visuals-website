import { useEffect, useState } from 'react'
import { FiMoon, FiSun } from 'react-icons/fi'
import clsx from 'clsx'

type Theme = 'light' | 'dark'

const STORAGE_KEY = 'dangelov.visuals-theme'

type ThemeToggleProps = {
  className?: string
}

const getPreferredTheme = (): Theme => {
  if (typeof window === 'undefined') {
    return 'light'
  }

  const stored = window.localStorage.getItem(STORAGE_KEY) as Theme | null
  if (stored) {
    return stored
  }

  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  return prefersDark ? 'dark' : 'light'
}

export const ThemeToggle = ({ className }: ThemeToggleProps) => {
  const [theme, setTheme] = useState<Theme>(getPreferredTheme)

  useEffect(() => {
    if (typeof document === 'undefined') return

    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    window.localStorage.setItem(STORAGE_KEY, theme)
  }, [theme])

  return (
    <button
      type="button"
      aria-label="Toggle dark mode"
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className={clsx(
        'group flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/60 text-ink shadow-soft backdrop-blur dark:bg-slate-900/60 dark:text-white',
        'transition hover:shadow-glow hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blush-400',
        className,
      )}
    >
      {theme === 'dark' ? (
        <FiSun className="text-lg text-blush-200" />
      ) : (
        <FiMoon className="text-lg text-dusk-600" />
      )}
    </button>
  )
}


