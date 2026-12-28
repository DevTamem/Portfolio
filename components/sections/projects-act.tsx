'use client'

import Image from 'next/image'
import { ArrowUpRight, Github } from 'lucide-react'
import { motion, useTransform, type MotionValue } from 'motion/react'
import { ScrollPortal } from '@/components/ui/scroll-portal'
import { ShiftCard } from '@/components/ui/shift-card'
import { DropBadge } from '@/components/ui/drop-badge'
import { useViewportFlags } from '@/components/motion/scroll-stage'
import { PORTFOLIO_PROJECTS, type PortfolioProject } from '@/data/projects'

const TOTAL_PROJECTS = String(PORTFOLIO_PROJECTS.length).padStart(2, '0')

function PortalOverlay({ progress }: { progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [0.42, 0.68, 0.92, 1], [0, 1, 1, 0.9])
  const y = useTransform(progress, [0.42, 0.68], [24, 0])

  return (
    <motion.div
      style={{ opacity, y }}
      className="flex h-full w-full flex-col justify-between p-8 text-zinc-50 md:p-14 will-change-transform"
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between border-b border-zinc-800/80 pb-4 text-[11px] font-medium uppercase tracking-[0.22em] text-zinc-400">
        <span>03 / THE REEL</span>
        <span>SELECTED WORK ({TOTAL_PROJECTS})</span>
      </div>

      <div className="mx-auto my-auto flex max-w-4xl flex-col items-center text-center">
        <p className="text-xs font-medium uppercase tracking-[0.26em] text-zinc-400">
          FEATURED SYSTEMS & INTERFACES
        </p>
        <h2 className="mt-4 font-heading text-5xl font-bold uppercase leading-[0.94] tracking-[-0.04em] text-zinc-50 md:text-7xl lg:text-8xl">
          SELECTED WORK.
        </h2>
        <p className="mt-5 max-w-xl text-sm leading-relaxed text-zinc-400 md:text-base">
          Scroll through six builds spanning 3D agent workspaces, desktop voice
          tooling, backend infrastructure, motion experiments, and tactile web
          tools.
        </p>
      </div>

      <div className="mx-auto flex w-full max-w-7xl items-center justify-between border-t border-zinc-800/80 pt-4 text-[11px] font-medium uppercase tracking-[0.22em] text-zinc-500">
        <span>CREATUREAGENT — PREVIEW FRAME</span>
        <span>CONTINUE SCROLLING ↓</span>
      </div>
    </motion.div>
  )
}

function ProjectVisual({ project }: { project: PortfolioProject }) {
  return (
    <div className="group flex flex-col gap-4">
      <div className="relative aspect-[3/2] w-full overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950">
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.title} screenshot`}
            fill
            sizes="(max-width: 768px) 100vw, 48vw"
            className="object-cover object-top scale-[1.03] grayscale contrast-110 transition-[filter,transform] duration-500 ease-out group-hover:scale-100 group-hover:grayscale-0"
          />
        ) : (
          <div className="relative flex h-full w-full flex-col justify-between bg-zinc-950 p-6 text-zinc-300 transition-colors duration-500 group-hover:bg-zinc-900">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  'linear-gradient(to right, #3f3f46 1px, transparent 1px), linear-gradient(to bottom, #3f3f46 1px, transparent 1px)',
                backgroundSize: '28px 28px',
              }}
            />
            <div className="relative z-10 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.22em] text-zinc-500">
              <span>SYS // {project.index}</span>
              <span>ARCHITECTURE</span>
            </div>
            <div className="relative z-10">
              <p className="font-heading text-3xl font-bold uppercase tracking-[-0.03em] text-zinc-100 sm:text-4xl">
                {project.title}
              </p>
              <p className="mt-1.5 text-xs uppercase tracking-[0.18em] text-zinc-500">
                {project.stack.slice(0, 3).join(' • ')}
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-500">
        <span>
          FRAME {project.index} / {TOTAL_PROJECTS}
        </span>
        <span>{project.image ? 'HOVER FOR COLOR' : 'SYSTEM BLUEPRINT'}</span>
      </div>
    </div>
  )
}

function ProjectAside({ project }: { project: PortfolioProject }) {
  return (
    <div className="flex flex-col gap-5 text-zinc-50">
      <div className="flex items-center gap-3">
        <span className="font-mono text-xs uppercase tracking-[0.22em] text-zinc-500">
          {project.index}
        </span>
        <DropBadge
          variant={project.status === 'Featured' ? 'default' : 'outline'}
          feel="snappy"
        >
          {project.status}
        </DropBadge>
      </div>

      <div>
        <h3 className="font-heading text-3xl font-bold tracking-[-0.03em] text-zinc-50 sm:text-4xl">
          {project.title}
        </h3>
        <p className="mt-2 text-base font-medium text-zinc-200">
          {project.pitch}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          {project.description}
        </p>
      </div>

      <div className="flex flex-wrap gap-2 pt-1">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-sm border border-zinc-800 bg-zinc-900/80 px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-zinc-300"
          >
            {tech}
          </span>
        ))}
      </div>

      {(project.links.github || project.links.live) && (
        <div className="flex flex-wrap items-center gap-4 border-t border-zinc-800/80 pt-5">
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-zinc-100 bg-zinc-100 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-950 transition-colors hover:bg-zinc-300"
            >
              Live Demo
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-zinc-700 bg-transparent px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-200 transition-colors hover:border-zinc-400 hover:text-zinc-50"
            >
              <Github className="h-3.5 w-3.5" />
              Source
            </a>
          )}
        </div>
      )}
    </div>
  )
}

export function ProjectsAct() {
  const { isMobile } = useViewportFlags()

  const portalMedia = (
    <div className="relative h-full w-full bg-zinc-950">
      <Image
        src="/images/creature-agent.jpg"
        alt="CreatureAgent preview framed inside ScrollPortal"
        fill
        sizes="100vw"
        className="object-cover grayscale contrast-110 opacity-35"
      />
      <div className="absolute inset-0 bg-zinc-950/60" />
    </div>
  )

  return (
    <div id="projects" className="relative z-10 w-full">
      {/* ScrollPortal aperture mounted directly over the zinc-50 handoff from Act 2 */}
      {isMobile ? (
        <section className="relative w-full bg-zinc-50 px-4 py-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950 px-6 py-16 text-zinc-50"
          >
            <div className="absolute inset-0">
              <Image
                src="/images/creature-agent.jpg"
                alt="CreatureAgent preview"
                fill
                sizes="100vw"
                className="object-cover grayscale contrast-110 opacity-30"
              />
              <div className="absolute inset-0 bg-zinc-950/65" />
            </div>
            <div className="relative z-10 flex flex-col gap-3">
              <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-zinc-400">
                03 / THE REEL
              </span>
              <h2 className="font-heading text-4xl font-bold uppercase leading-[0.95] tracking-[-0.04em]">
                SELECTED WORK.
              </h2>
              <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
                Six builds spanning 3D agent workspaces, desktop voice tooling,
                backend infrastructure, motion experiments, and tactile web
                tools.
              </p>
            </div>
          </motion.div>
        </section>
      ) : (
        <ScrollPortal
          media={portalMedia}
          scrollHeight="200vh"
          stickyClassName="h-[100dvh] bg-zinc-50"
          initialInsetX={10}
          initialInsetY={12}
          initialRadius={20}
          mediaScale={1.1}
          feel="playful"
          className="bg-zinc-50"
        >
          {(progress) => <PortalOverlay progress={progress} />}
        </ScrollPortal>
      )}

      {/* Projects Showcase Stage on pure zinc-950 */}
      <div className="dark relative w-full bg-zinc-950 text-zinc-50">
        {isMobile ? (
          <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-16">
            {PORTFOLIO_PROJECTS.map((project) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col gap-6 rounded-xl border border-zinc-800 bg-zinc-900/60 p-5"
              >
                <ProjectVisual project={project} />
                <ProjectAside project={project} />
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="w-full divide-y divide-zinc-900">
            {PORTFOLIO_PROJECTS.map((project, idx) => (
              <ShiftCard
                key={project.id}
                direction={idx % 2 === 0 ? 'left' : 'right'}
                scrollHeight="185vh"
                stickyClassName="h-[100dvh] bg-zinc-950"
                squish
                feel="playful"
                className="bg-zinc-950"
                cardClassName="rounded-xl border-zinc-800/90 bg-zinc-900/75 p-5 sm:p-6"
                aside={<ProjectAside project={project} />}
              >
                <ProjectVisual project={project} />
              </ShiftCard>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
