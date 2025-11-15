import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { FiArrowUpRight, FiInstagram, FiMail, FiPhone } from 'react-icons/fi'

export const ContactSection = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })
  const contacts = [
    {
      icon: FiMail,
      label: 'Email',
      value: 'hello@dangelov.visuals',
      href: 'mailto:hello@dangelov.visuals',
    },
    {
      icon: FiPhone,
      label: 'Set phone',
      value: '+359 88 401 2231',
      href: 'tel:+359884012231',
    },
    {
      icon: FiInstagram,
      label: 'Instagram',
      value: '@dangelov.visuals',
      href: 'https://instagram.com/dangelov.visuals',
    },
  ]

  return (
    <section
      id="contact"
      data-section
      ref={ref}
      className="relative w-full overflow-hidden py-24 sm:py-32"
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-dusk-50/20 to-white dark:from-[#0c1018] dark:via-slate-950/30 dark:to-[#0c1018]" />
      
      {/* Content Container */}
      <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="grid gap-12 lg:grid-cols-[1.1fr,0.9fr]"
        >
        <div className="space-y-6">
          <p className="text-xs uppercase tracking-[0.5em] text-slate-500 dark:text-slate-300">
            Booking
          </p>
          <h2 className="font-display text-3xl text-ink dark:text-white sm:text-4xl">
            Ready for your next frame?
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-300">
            Available for narrative, fashion, branded, and documentary gigs across Europe. Based in
            Sofia with a soft spot for Lisbon, Vienna, and Berlin. Let’s design the palette that
            carries your story.
          </p>
          <div className="flex flex-col gap-4 text-sm text-slate-500 dark:text-slate-300">
            <p>
              Contact me personally if you are interested in learning more about me at Instagram{' '}
              <a
                href="https://instagram.com/dangelov.ivanov"
                className="inline-flex items-center gap-2 text-blush-500 underline decoration-dotted underline-offset-4"
                target="_blank"
                rel="noopener noreferrer"
              >
                @dangelov.ivanov
                <FiArrowUpRight />
              </a>
            </p>
          </div>
        </div>

        <div className="grid gap-4 rounded-[2rem] bg-slate-50/80 p-6 dark:bg-slate-900/40">
          {contacts.map(({ icon: Icon, label, value, href }) => (
            <a
              key={label}
              href={href}
              className="flex items-center gap-4 rounded-3xl border border-white/60 bg-white/80 p-5 text-left transition hover:-translate-y-0.5 hover:border-blush-300 hover:bg-white dark:border-white/10 dark:bg-slate-950/30 dark:hover:border-white/40"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blush-100 to-dusk-100 text-dusk-600 dark:from-dusk-800 dark:to-slate-900 dark:text-white">
                <Icon className="text-xl" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.4em] text-slate-500 dark:text-slate-300">
                  {label}
                </p>
                <p className="text-lg font-semibold text-ink dark:text-white">{value}</p>
              </div>
            </a>
          ))}
        </div>
        </motion.div>
      </div>
    </section>
  )
}


