import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { FiArrowLeft, FiX } from 'react-icons/fi'
import { projects, type Project } from '../data/projects'

type ProjectsPageProps = {
  onClose: () => void
}

export const ProjectsPage = ({ onClose }: ProjectsPageProps) => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-white dark:bg-[#0c1018]">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/50 bg-white/80 backdrop-blur-lg dark:border-slate-800/50 dark:bg-[#0c1018]/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-8 lg:px-12">
          <h1 className="font-display text-2xl font-bold text-ink dark:text-white">Projects</h1>
          <button
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white/80 text-slate-600 transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:bg-slate-800"
            aria-label="Close projects page"
          >
            <FiX className="text-xl" />
          </button>
        </div>
      </header>

      {/* Content */}
      <main className="mx-auto max-w-7xl px-6 py-12 sm:px-8 lg:px-12">
        {selectedProject ? (
          <ProjectDetail project={selectedProject} onBack={() => setSelectedProject(null)} />
        ) : (
          <ProjectsGrid onProjectSelect={setSelectedProject} />
        )}
      </main>
    </div>
  )
}

type ProjectsGridProps = {
  onProjectSelect: (project: Project) => void
}

const ProjectsGrid = ({ onProjectSelect }: ProjectsGridProps) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.6 }}
      className="space-y-12"
    >
      <div>
        <p className="text-xs uppercase tracking-[0.5em] text-slate-500 dark:text-slate-300">
          Portfolio
        </p>
        <h2 className="mt-4 font-display text-4xl font-bold text-ink dark:text-white sm:text-5xl">
          Selected Projects
        </h2>
        <p className="mt-4 max-w-2xl text-base text-slate-600 dark:text-slate-300">
          A curated selection of recent work spanning fashion, documentary, narrative, and commercial
          projects across Europe.
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            onClick={() => onProjectSelect(project)}
          />
        ))}
      </div>
    </motion.div>
  )
}

type ProjectCardProps = {
  project: Project
  index: number
  onClick: () => void
}

const ProjectCard = ({ project, index, onClick }: ProjectCardProps) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onClick={onClick}
      className="group cursor-pointer overflow-hidden rounded-2xl border border-slate-200/60 bg-white shadow-soft transition-all hover:-translate-y-1 hover:border-blush-300/40 hover:shadow-lg dark:border-slate-800/60 dark:bg-slate-900/40 dark:hover:border-blush-500/20"
    >
      <div className="relative aspect-video overflow-hidden">
        <img
          src={project.imageUrl}
          alt={project.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
        <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">
          <p className="text-sm font-semibold text-white">{project.role}</p>
        </div>
      </div>
      <div className="p-6">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="font-display text-xl font-semibold text-ink dark:text-white">
            {project.title}
          </h3>
          <span className="text-sm text-slate-500 dark:text-slate-400">{project.year}</span>
        </div>
        <p className="mb-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-slate-200/60 bg-slate-50/60 px-3 py-1 text-xs font-medium text-slate-600 dark:border-slate-700/60 dark:bg-slate-800/40 dark:text-slate-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

type ProjectDetailProps = {
  project: Project
  onBack: () => void
}

const ProjectDetail = ({ project, onBack }: ProjectDetailProps) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-8"
    >
      {/* Back Button */}
      <button
        onClick={onBack}
        className="group flex items-center gap-2 text-slate-600 transition hover:text-ink dark:text-slate-400 dark:hover:text-white"
      >
        <FiArrowLeft className="transition-transform group-hover:-translate-x-1" />
        <span className="text-sm font-medium">Back to projects</span>
      </button>

      {/* Hero Image */}
      <div className="relative aspect-video overflow-hidden rounded-2xl">
        <img
          src={project.imageUrl}
          alt={project.title}
          className="h-full w-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute bottom-8 left-8 right-8">
          <h1 className="mb-2 font-display text-4xl font-bold text-white sm:text-5xl">
            {project.title}
          </h1>
          <p className="text-lg text-white/90">{project.role}</p>
        </div>
      </div>

      {/* Project Info */}
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
          {/* Extended Description */}
          <div>
            <h2 className="mb-4 font-display text-2xl font-semibold text-ink dark:text-white">
              About this project
            </h2>
            <p className="leading-relaxed text-slate-600 dark:text-slate-300">
              {project.extendedDescription}
            </p>
          </div>

          {/* Approach */}
          {project.approach && (
            <div>
              <h3 className="mb-3 font-display text-xl font-semibold text-ink dark:text-white">
                Approach
              </h3>
              <p className="leading-relaxed text-slate-600 dark:text-slate-300">
                {project.approach}
              </p>
            </div>
          )}

          {/* Challenges */}
          {project.challenges && (
            <div>
              <h3 className="mb-3 font-display text-xl font-semibold text-ink dark:text-white">
                Challenges
              </h3>
              <p className="leading-relaxed text-slate-600 dark:text-slate-300">
                {project.challenges}
              </p>
            </div>
          )}

          {/* Outcome */}
          {project.outcome && (
            <div>
              <h3 className="mb-3 font-display text-xl font-semibold text-ink dark:text-white">
                Outcome
              </h3>
              <p className="leading-relaxed text-slate-600 dark:text-slate-300">
                {project.outcome}
              </p>
            </div>
          )}
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200/60 bg-slate-50/50 p-6 dark:border-slate-800/60 dark:bg-slate-900/40">
            <h3 className="mb-4 font-display text-lg font-semibold text-ink dark:text-white">
              Project Details
            </h3>
            <div className="space-y-4">
              {project.client && (
                <div>
                  <p className="mb-1 text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                    Client
                  </p>
                  <p className="font-medium text-ink dark:text-white">{project.client}</p>
                </div>
              )}
              <div>
                <p className="mb-1 text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                  Role
                </p>
                <p className="font-medium text-ink dark:text-white">{project.role}</p>
              </div>
              <div>
                <p className="mb-1 text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                  Year
                </p>
                <p className="font-medium text-ink dark:text-white">{project.year}</p>
              </div>
              {project.location && (
                <div>
                  <p className="mb-1 text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                    Location
                  </p>
                  <p className="font-medium text-ink dark:text-white">{project.location}</p>
                </div>
              )}
            </div>
          </div>

          {/* Tags */}
          <div className="rounded-2xl border border-slate-200/60 bg-slate-50/50 p-6 dark:border-slate-800/60 dark:bg-slate-900/40">
            <h3 className="mb-4 font-display text-lg font-semibold text-ink dark:text-white">
              Tags
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-slate-200/60 bg-white/60 px-3 py-1 text-xs font-medium text-slate-600 dark:border-slate-700/60 dark:bg-slate-800/40 dark:text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Equipment */}
          {project.equipment && project.equipment.length > 0 && (
            <div className="rounded-2xl border border-slate-200/60 bg-slate-50/50 p-6 dark:border-slate-800/60 dark:bg-slate-900/40">
              <h3 className="mb-4 font-display text-lg font-semibold text-ink dark:text-white">
                Equipment
              </h3>
              <ul className="space-y-2">
                {project.equipment.map((item, index) => (
                  <li key={index} className="text-sm text-slate-600 dark:text-slate-300">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}

