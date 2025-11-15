import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import portraitImg from '../img/IMG_4504.jpeg'

export const AboutSection = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })
  const pillars = [
    {
      title: 'Soft color science',
      copy:
        'Subtle pastel palettes, gentle roll-off, and curated LUT stacks to keep skin luminous across lighting scenarios.',
    },
    {
      title: 'Agile setups',
      copy:
        'Compact rigs, wireless monitoring, and modular lighting trees make micro-crews feel expansive without losing intimacy.',
    },
    {
      title: 'Narrative instincts',
      copy:
        'Documentary empathy meets fashion precision so each frame carries emotion, not just polish.',
    },
  ]

  return (
    <section
      id="about"
      data-section
      ref={ref}
      className="relative w-full overflow-hidden py-24 sm:py-32"
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-mist/50 to-white dark:from-[#0c1018] dark:via-slate-950/50 dark:to-[#0c1018]" />
      
      {/* Content Container - Centered with max-width for readability */}
      <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="grid gap-12 lg:grid-cols-[1.1fr,0.9fr] lg:items-center"
        >
        <div className="space-y-8">
          <p className="text-xs uppercase tracking-[0.5em] text-slate-500 dark:text-slate-300">
            About
          </p>
          <h2 className="font-display text-3xl text-ink dark:text-white sm:text-4xl">
            Minimal crew, maximal atmosphere.
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-300">
            I’m Daniel Angelov—a Sofia-based cinematographer partnering with independent studios,
            labels, and directors across Europe. My toolkit includes Arri, RED, and Super 16mm
            packages, with a penchant for handheld rhythm and practical light builds.
          </p>
          <div className="grid gap-6 rounded-3xl border border-white/30 bg-white/70 p-6 shadow-inner dark:bg-slate-900/50">
            <p className="text-sm uppercase tracking-[0.4em] text-slate-500 dark:text-slate-300">
              Selected clients
            </p>
            <div className="flex flex-wrap gap-4 text-lg font-semibold text-dusk-500 dark:text-white/80">
              <span>Muse Haus</span>
              <span>Kino Sofia</span>
              <span>Azure Lines</span>
              <span>Quiet Craft</span>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-3xl border border-white/60 bg-white/80 p-5 shadow-soft dark:border-white/10 dark:bg-slate-950/40"
              >
                <h3 className="font-display text-xl text-dusk-700 dark:text-white">{pillar.title}</h3>
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{pillar.copy}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[2.2rem] border border-white/40 bg-slate-900/20 shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-br from-blush-200/30 via-transparent to-dusk-500/20" />
          <img
            src={portraitImg}
            alt="Danail Ivanov behind the camera"
            className="relative h-full w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-x-6 bottom-6 rounded-2xl bg-slate-900/75 p-5 text-white backdrop-blur-md">
            <p className="text-xs uppercase tracking-[0.4em] text-white/60">Danail Ivanov</p>
            <p className="font-display text-2xl">Cinematographer & color romantic</p>
            <p className="mt-2 text-sm text-white/80">
              Sofia • Lisbon • Vienna — bilingual sets, analog textures, modern workflows.
            </p>
          </div>
        </div>
        </motion.div>
      </div>
    </section>
  )
}


