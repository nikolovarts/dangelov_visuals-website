import { FiPlay } from 'react-icons/fi'

export const Hero = () => {
  return (
    <section
      id="hero"
      data-section
      className="relative overflow-hidden rounded-[2.5rem] bg-white/80 px-6 py-16 shadow-soft ring-1 ring-black/5 dark:bg-slate-950/40 dark:ring-white/5 sm:px-10 lg:px-14"
    >
      <div className="absolute inset-x-6 inset-y-8 rounded-[2rem] bg-gradient-to-br from-blush-200/60 via-white/30 to-mist/40 blur-3xl dark:from-dusk-900/40 dark:via-slate-900/10 dark:to-slate-900/10" />
      <div className="relative grid gap-12 lg:grid-cols-[1.1fr,0.9fr]">
        <div className="space-y-6">
          <p className="text-sm uppercase tracking-[0.6em] text-slate-500 dark:text-slate-300">
            dangelov.visuals
          </p>
          <h1 className="font-display text-4xl leading-tight text-ink dark:text-white sm:text-5xl">
            Indie cinematographer crafting tactile frames with soft gradients and bold light.
          </h1>
          <p className="max-w-xl text-base text-slate-600 dark:text-slate-300">
            I combine analog instincts with nimble digital workflows to help independent artists,
            fashion brands, and doc crews tell luminous stories across Europe.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#contact"
              className="group inline-flex items-center justify-center rounded-full bg-gradient-to-r from-blush-400 to-dusk-400 px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-white shadow-glow transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blush-300"
            >
              Book a shoot
            </a>
            <a
              href="https://vimeo.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 px-6 py-3 text-sm font-semibold text-dusk-700 transition hover:-translate-y-0.5 hover:border-blush-300 hover:text-blush-500 dark:border-white/20 dark:text-white"
            >
              <FiPlay />
              Latest reel
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-white/80 to-blush-200/20 blur-2xl dark:from-dusk-800/60 dark:to-slate-900/30" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-slate-900 text-white shadow-soft">
            <img
              src="https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80"
              alt="Behind the scenes from a dangelov.visuals shoot"
              className="h-80 w-full object-cover sm:h-[26rem]"
            />
            <div className="absolute inset-x-6 bottom-6 flex flex-col gap-3 rounded-2xl bg-slate-900/80 p-4 backdrop-blur">
              <p className="text-xs uppercase tracking-[0.4em] text-white/60">Latest frames</p>
              <p className="font-display text-2xl">I film the way morning haze feels.</p>
              <div className="flex gap-4 text-sm text-white/70">
                <span>Arri Alexa</span>
                <span>Cooke Speed Panchro</span>
                <span>36mm</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}


