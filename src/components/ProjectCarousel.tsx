import clsx from 'clsx'
import type { CSSProperties, KeyboardEvent } from 'react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi'
import type { Project } from '../data/projects'

type ProjectCarouselProps = {
  projects: Project[]
}

const AUTOPLAY_DELAY = 6500

const ProjectCard = ({
  project,
  className,
  style,
  ariaHidden,
}: {
  project: Project
  className?: string
  style?: CSSProperties
  ariaHidden?: boolean
}) => (
  <article
    aria-hidden={ariaHidden}
    className={clsx(
      'relative flex w-full flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 text-white shadow-soft backdrop-blur',
      className,
    )}
    style={style}
  >
    <div className="relative">
      <img
        src={project.imageUrl}
        alt={project.title}
        className="h-80 w-full object-cover sm:h-[24rem]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <span className="text-xs uppercase tracking-[0.5em] text-white/70">
          {project.year}
        </span>
        <h3 className="mt-3 font-display text-2xl">{project.title}</h3>
        <p className="text-sm text-white/80">{project.role}</p>
      </div>
    </div>
    <div className="space-y-4 p-6 text-white/80">
      <p>{project.description}</p>
      <div className="flex flex-wrap gap-3 text-xs uppercase tracking-[0.2em] text-white/60">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-white/30 px-4 py-2 text-[0.7rem]"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  </article>
)

export const ProjectCarousel = ({ projects }: ProjectCarouselProps) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const trackRef = useRef<HTMLDivElement>(null)

  const totalSlides = projects.length
  const angleStep = useMemo(() => 360 / totalSlides, [totalSlides])
  const radius = 420

  const focusTrack = () => trackRef.current?.focus()

  const goTo = (index: number) => {
    setCurrentIndex(((index % totalSlides) + totalSlides) % totalSlides)
  }

  const handleNext = () => goTo(currentIndex + 1)
  const handlePrev = () => goTo(currentIndex - 1)

  useEffect(() => {
    const id = window.setInterval(() => {
      setCurrentIndex((prev) => ((prev + 1) % totalSlides))
    }, AUTOPLAY_DELAY)
    return () => window.clearInterval(id)
  }, [totalSlides])

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      handleNext()
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      handlePrev()
    }
  }

  const indicators = (
    <div className="flex flex-wrap items-center gap-3">
      {projects.map((project, index) => {
        const isActive = index === currentIndex
        return (
          <button
            key={project.id}
            type="button"
            aria-label={`Go to slide ${index + 1}`}
            className={`h-2 w-10 rounded-full transition ${
              isActive ? 'bg-white' : 'bg-white/30'
            }`}
            onClick={() => goTo(index)}
          />
        )
      })}
    </div>
  )

  const navButtons = (
    <div className="flex items-center gap-3">
      <button
        type="button"
        aria-label="View previous project"
        onClick={() => {
          handlePrev()
          focusTrack()
        }}
        className="flex h-12 w-12 items-center justify-center rounded-full border border-white/40 text-white transition hover:border-white hover:bg-white/10"
      >
        <FiArrowLeft />
      </button>
      <button
        type="button"
        aria-label="View next project"
        onClick={() => {
          handleNext()
          focusTrack()
        }}
        className="flex h-12 w-12 items-center justify-center rounded-full border border-white/40 text-white transition hover:border-white hover:bg-white/10"
      >
        <FiArrowRight />
      </button>
    </div>
  )

  const fallbackSlider = (
    <div className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6 lg:hidden">
      {projects.map((project) => (
        <div
          key={project.id}
          className="min-w-[85%] snap-center md:min-w-[60%]"
        >
          <ProjectCard project={project} />
        </div>
      ))}
    </div>
  )

  const threeDCarousel = (
    <div className="relative hidden lg:block">
      <div
        ref={trackRef}
        tabIndex={0}
        role="group"
        aria-roledescription="3D carousel"
        aria-label={`Project ${currentIndex + 1} of ${totalSlides}`}
        className="relative h-[34rem] w-full outline-none"
        onKeyDown={handleKeyDown}
      >
        <div className="absolute inset-0 perspective-[1600px]">
          <div
            className="absolute inset-0 mx-auto flex items-center justify-center transition-transform duration-700 ease-[cubic-bezier(.25,.8,.25,1)] will-change-transform"
            style={{
              transform: `translateZ(-${radius}px) rotateY(${
                -currentIndex * angleStep
              }deg)`,
              transformStyle: 'preserve-3d',
            }}
          >
            {projects.map((project, index) => {
              const isActive = index === currentIndex
              return (
                <ProjectCard
                  key={project.id}
                  project={project}
                  className="absolute w-[20rem] max-w-[260px] bg-slate-950/70"
                  style={{
                    transform: `rotateY(${index * angleStep}deg) translateZ(${radius}px) scale(${
                      isActive ? 1 : 0.9
                    })`,
                    opacity: isActive ? 1 : 0.35,
                    transition: 'opacity 400ms ease, transform 400ms ease',
                    pointerEvents: isActive ? 'auto' : 'none',
                  }}
                  ariaHidden={!isActive}
                />
              )
            })}
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        {indicators}
        {navButtons}
      </div>
    </div>
  )

  return (
    <section
      id="projects"
      data-section
      className="rounded-[2.5rem] bg-slate-900 text-white shadow-soft sm:px-6 sm:py-10"
    >
      <div className="flex flex-col gap-6 px-6 py-10 sm:px-8">
        <div className="flex flex-col gap-3">
          <p className="text-xs uppercase tracking-[0.6em] text-white/50">Selected work</p>
          <h2 className="font-display text-3xl sm:text-4xl">Recent frames</h2>
          <p className="max-w-2xl text-sm text-white/70">
            A tactile carousel inspired by immersive 3D reel galleries keeps the spotlight on one
            hero project while hinting at the next frames in the orbit.
          </p>
        </div>

        {threeDCarousel}
        {fallbackSlider}

        <div className="flex flex-wrap items-center justify-between gap-4">
          {indicators}
          {navButtons}
        </div>
      </div>
    </section>
  )
}
