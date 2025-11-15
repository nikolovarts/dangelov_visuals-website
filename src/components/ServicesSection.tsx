import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { FiCamera, FiFilm, FiMusic, FiVideo, FiHeart, FiBriefcase } from 'react-icons/fi'

export const ServicesSection = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })
  const services = [
    {
      icon: FiFilm,
      title: 'Narrative Films',
      description: 'Feature-length and short films with cinematic storytelling, character-driven narratives, and atmospheric visuals.',
      features: ['Feature films', 'Short films', 'Indie productions'],
      color: 'from-blush-400/20 to-dusk-400/20',
      iconColor: 'text-blush-500 dark:text-blush-300',
    },
    {
      icon: FiBriefcase,
      title: 'Fashion & Commercial',
      description: 'Brand campaigns, lookbooks, and fashion films that blend editorial aesthetics with commercial precision.',
      features: ['Brand campaigns', 'Lookbooks', 'Editorial content'],
      color: 'from-dusk-400/20 to-blush-400/20',
      iconColor: 'text-dusk-500 dark:text-dusk-300',
    },
    {
      icon: FiCamera,
      title: 'Documentary',
      description: 'Intimate documentary work capturing authentic moments with handheld intimacy and natural lighting.',
      features: ['Docu-series', 'Short docs', 'Behind the scenes'],
      color: 'from-blush-300/20 to-dusk-500/20',
      iconColor: 'text-blush-400 dark:text-blush-200',
    },
    {
      icon: FiMusic,
      title: 'Music Videos',
      description: 'Visual storytelling for artists, combining performance with narrative elements and dynamic camera movement.',
      features: ['Performance videos', 'Concept videos', 'Live sessions'],
      color: 'from-dusk-500/20 to-blush-500/20',
      iconColor: 'text-dusk-400 dark:text-dusk-200',
    },
    {
      icon: FiHeart,
      title: 'Wedding Films',
      description: 'Cinematic wedding documentation that captures the emotion and beauty of your special day with an artistic eye.',
      features: ['Wedding films', 'Engagement shoots', 'Anniversary videos'],
      color: 'from-blush-500/20 to-dusk-300/20',
      iconColor: 'text-blush-600 dark:text-blush-400',
    },
    {
      icon: FiVideo,
      title: 'Branded Content',
      description: 'Corporate videos, product showcases, and brand stories that communicate your message with visual elegance.',
      features: ['Corporate videos', 'Product films', 'Brand stories'],
      color: 'from-dusk-300/20 to-blush-400/20',
      iconColor: 'text-dusk-600 dark:text-dusk-400',
    },
  ]

  return (
    <section
      id="services"
      data-section
      ref={ref}
      className="relative w-full overflow-hidden py-24 sm:py-32"
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-blush-50/30 to-white dark:from-[#0c1018] dark:via-dusk-900/20 dark:to-[#0c1018]" />
      
      {/* Content Container */}
      <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-12"
        >
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.5em] text-slate-500 dark:text-slate-300">
            Services
          </p>
          <h2 className="font-display text-3xl text-ink dark:text-white sm:text-4xl">
            What I offer
          </h2>
          <p className="max-w-2xl text-base text-slate-600 dark:text-slate-300">
            From intimate documentaries to high-end commercial work, I bring cinematic quality and
            narrative depth to every project. Each service is tailored to your vision.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <div
                key={service.title}
                className="group relative overflow-hidden rounded-[2rem] border border-white/40 bg-white/60 p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-blush-300/40 hover:bg-white/80 hover:shadow-lg dark:border-white/10 dark:bg-slate-950/40 dark:hover:border-blush-500/20 dark:hover:bg-slate-900/60"
              >
                {/* Gradient Background */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
                />

                {/* Content */}
                <div className="relative z-10 space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blush-100/50 to-dusk-100/50 dark:from-dusk-800/50 dark:to-slate-900/50">
                      <Icon className={`text-2xl ${service.iconColor}`} />
                    </div>
                    <h3 className="font-display text-xl text-ink dark:text-white">
                      {service.title}
                    </h3>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {service.description}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {service.features.map((feature) => (
                      <span
                        key={feature}
                        className="rounded-full border border-slate-200/60 bg-white/60 px-3 py-1 text-xs font-medium text-slate-600 dark:border-slate-700/60 dark:bg-slate-900/40 dark:text-slate-300"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Decorative Corner */}
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br from-blush-200/20 to-dusk-300/20 blur-2xl transition-opacity duration-300 group-hover:opacity-50" />
              </div>
            )
          })}
        </div>

        {/* Call to Action */}
        <div className="rounded-[2rem] border border-blush-200/40 bg-gradient-to-br from-blush-50/50 to-dusk-50/50 p-8 text-center dark:border-blush-500/20 dark:from-dusk-900/30 dark:to-slate-900/40">
          <p className="font-display text-2xl text-ink dark:text-white sm:text-3xl">
            Let's discuss your project
          </p>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
            Every project is unique. Reach out to discuss how we can bring your vision to life.
          </p>
          <a
            href="#contact"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-blush-400 to-dusk-400 px-8 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-white shadow-glow transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blush-300"
          >
            Get in touch
          </a>
        </div>
        </motion.div>
      </div>
    </section>
  )
}

