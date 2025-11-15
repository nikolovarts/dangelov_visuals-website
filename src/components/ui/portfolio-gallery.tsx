"use client"

import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { useState } from 'react'

import { cn } from '@/lib/utils'

interface PortfolioGalleryProps {
  title?: string
  archiveButton?: {
    text: string
    href: string
  }
  images?: Array<{
    src: string
    alt: string
    title?: string
  }>
  className?: string
  maxHeight?: number
  spacing?: string
  onImageClick?: (index: number) => void
  /**
   * Whether to pause marquee animation on hover (mobile only)
   * @default true
   */
  pauseOnHover?: boolean
  /**
   * Number of times to repeat the content in marquee (mobile only)
   * @default 4
   */
  marqueeRepeat?: number
}

export function PortfolioGallery({
  title = 'Browse my library',
  archiveButton = {
    text: 'View gallery',
    href: '/work',
  },
  images: customImages,
  className = '',
  maxHeight = 120,
  spacing = '-space-x-72 md:-space-x-80',
  onImageClick,
  pauseOnHover = true,
  marqueeRepeat = 4,
}: PortfolioGalleryProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const defaultImages = [
    {
      src: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=900&h=600&fit=crop&q=80',
      alt: 'Golden hour portrait in Sofia park',
      title: 'Muse Haus SS25',
    },
    {
      src: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900&h=600&fit=crop&q=80',
      alt: 'Motion blur shot of dancer with neon lights',
      title: 'Neon Ballet',
    },
    {
      src: 'https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=900&h=600&fit=crop&q=80',
      alt: 'Steadicam looking through vintage mirrors',
      title: 'Quiet Craft BTS',
    },
    {
      src: 'https://images.unsplash.com/photo-1500534314215-6312f390df76?w=900&h=600&fit=crop&q=80',
      alt: 'Cinematographer shooting on gimbal at sunrise',
      title: 'Run & gun doc',
    },
    {
      src: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=900&h=600&fit=crop&q=80',
      alt: 'Styled tabletop detail with pastel gels',
      title: 'Azure Lines lookbook',
    },
    {
      src: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=900&h=600&fit=crop&q=80',
      alt: 'Editorial portrait with diffused keylight',
      title: 'Berlin portraits',
    },
    {
      src: 'https://images.unsplash.com/photo-1500534314215-6312f390df76?w=900&h=600&fit=crop&q=80',
      alt: 'Camera operator framing handheld shot downtown',
      title: 'City pulse',
    },
    {
      src: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=900&h=600&fit=crop&q=80',
      alt: 'Silhouette of singer on hazy stage',
      title: 'Festival doc',
    },
    {
      src: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=900&h=600&fit=crop&q=80',
      alt: 'Minimal still life with soft lavender background',
      title: 'Product vignette',
    },
    {
      src: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=900&h=600&fit=crop&q=80',
      alt: 'Lens flare over vintage car windshield',
      title: 'Tour film',
    },
    {
      src: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900&h=600&fit=crop&q=80',
      alt: 'Crew lighting setup with practical bulbs',
      title: 'Interior mood',
    },
    {
      src: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=900&h=600&fit=crop&q=80',
      alt: 'Drone frame of coastline with mist',
      title: 'Adriatic aerials',
    },
  ]

  const images = customImages || defaultImages

  return (
    <section
      aria-label={title}
      className={`relative w-full overflow-hidden py-24 sm:py-32 ${className}`}
      id="projects"
      data-section
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-mist/30 to-white dark:from-[#0c1018] dark:via-slate-950/40 dark:to-[#0c1018]" />
      
      {/* Content Container */}
      <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        {/* Header Section */}
        <div className="relative z-10 pb-10 text-center">
          <p className="text-xs uppercase tracking-[0.5em] text-slate-500 dark:text-slate-300">Portfolio</p>
          <h2 className="mt-4 text-balance text-4xl font-display text-ink dark:text-white md:text-5xl">
            {title}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base text-slate-600 dark:text-slate-200">
            A running archive of branded shorts, narrative essays, and touring documentaries. Hover
            to surface metadata or tap to pause frames.
          </p>
          <a
            href={archiveButton.href}
            onClick={(e) => {
              if (archiveButton.href.startsWith('#')) {
                e.preventDefault()
                window.location.hash = archiveButton.href
              }
            }}
            className="group mt-8 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-blush-400 to-dusk-400 px-6 py-3 font-medium uppercase tracking-[0.2em] text-white shadow-glow transition hover:-translate-y-0.5"
          >
            <span>{archiveButton.text}</span>
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        {/* Desktop 3D overlapping layout - hidden on mobile */}
        <div className="relative hidden h-[420px] overflow-hidden bg-gradient-to-b from-white/40 to-transparent px-6 pb-6 md:block lg:h-[460px]">
          <div className={`flex ${spacing} pb-8 pt-40 items-end justify-center`}>
            {images.map((image, index) => {
              // Calculate stagger height - peak in middle, descending to edges
              const totalImages = images.length
              const middle = Math.floor(totalImages / 2)
              const distanceFromMiddle = Math.abs(index - middle)
              const staggerOffset = maxHeight - distanceFromMiddle * 20

              const zIndex = totalImages - index

              const isHovered = hoveredIndex === index
              const isOtherHovered = hoveredIndex !== null && hoveredIndex !== index

              // When hovering: hovered card moves to consistent top position, others move to baseline
              const yOffset = isHovered ? -120 : isOtherHovered ? 0 : -staggerOffset

              return (
                <motion.div
                  key={index}
                  className="group cursor-pointer flex-shrink-0"
                  style={{
                    zIndex: zIndex,
                  }}
                  initial={{
                    transform: `perspective(5000px) rotateY(-45deg) translateY(200px)`,
                    opacity: 0,
                  }}
                  animate={{
                    transform: `perspective(5000px) rotateY(-45deg) translateY(${yOffset}px)`,
                    opacity: 1,
                  }}
                  transition={{
                    duration: 0.2, // Much faster hover animation
                    delay: index * 0.05, // Faster entrance stagger
                    ease: [0.25, 0.1, 0.25, 1],
                  }}
                  onHoverStart={() => setHoveredIndex(index)}
                  onHoverEnd={() => setHoveredIndex(null)}
                  onClick={() => onImageClick?.(index)}
                >
                  <div
                    className="relative aspect-video w-64 rounded-xl border border-white/40 bg-black/50 text-left text-white shadow-2xl transition-transform duration-300 group-hover:scale-105 md:w-80 lg:w-96"
                    style={{
                      boxShadow: `
                        rgba(0, 0, 0, 0.01) 0.796192px 0px 0.796192px 0px,
                        rgba(0, 0, 0, 0.03) 2.41451px 0px 2.41451px 0px,
                        rgba(0, 0, 0, 0.08) 6.38265px 0px 6.38265px 0px,
                        rgba(0, 0, 0, 0.25) 20px 0px 20px 0px
                      `,
                    }}
                  >
                    <>
                      <img
                        src={image.src || '/placeholder.svg'}
                        alt={image.alt}
                        className="h-full w-full object-cover object-left-top"
                        loading="lazy"
                        decoding="async"
                      />
                      {image.title && (
                        <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-slate-950/70 p-3 text-sm font-medium uppercase tracking-[0.2em] text-white/90 backdrop-blur">
                          {image.title}
                        </div>
                      )}
                    </>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Mobile marquee layout */}
        <div className="relative block pb-8 md:hidden">
          <div
            className={cn(
              'group flex overflow-hidden p-2 [--duration:40s] [--gap:1rem] [gap:var(--gap)]',
              'flex-row',
            )}
          >
            {Array(marqueeRepeat)
              .fill(0)
              .map((_, i) => (
                <div
                  key={i}
                  className={cn('flex shrink-0 justify-around [gap:var(--gap)]', 'animate-marquee flex-row', {
                    'group-hover:[animation-play-state:paused]': pauseOnHover,
                  })}
                >
                  {images.map((image, index) => (
                    <div
                      key={`${i}-${index}`}
                      className="group cursor-pointer flex-shrink-0"
                      onClick={() => onImageClick?.(index)}
                    >
                      <div
                        className="relative aspect-video w-64 rounded-lg overflow-hidden transition-transform duration-300 group-hover:scale-105"
                        style={{
                          boxShadow: `
                            rgba(0, 0, 0, 0.01) 0.796192px 0px 0.796192px 0px,
                            rgba(0, 0, 0, 0.03) 2.41451px 0px 2.41451px 0px,
                            rgba(0, 0, 0, 0.08) 6.38265px 0px 6.38265px 0px,
                            rgba(0, 0, 0, 0.25) 20px 0px 20px 0px
                          `,
                        }}
                      >
                        <img
                          src={image.src || '/placeholder.svg'}
                          alt={image.alt}
                          className="w-full h-full object-cover object-left-top"
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              ))}
          </div>
        </div>
      </div>
    </section>
  )
}

