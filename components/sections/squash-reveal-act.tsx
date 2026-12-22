'use client'

import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { motion, useInView, useTransform } from 'motion/react'
import { ChromaWall, type ChromaWallImage } from '@/components/ui/chroma-wall'
import { PeelText } from '@/components/ui/peel-text'
import { MorphText } from '@/components/ui/morph-text'
import { SquashButton } from '@/components/ui/squash-button'
import { PopCopyButton } from '@/components/ui/pop-copy-button'
import {
  ScrollStage,
  type ScrollStageContextValue,
} from '@/components/motion/scroll-stage'

const CHROMA_IMAGES: ChromaWallImage[] = [
  { src: '/images/creature-agent.jpg', alt: 'CreatureAgent workspace', aspectRatio: 'landscape' },
  { src: '/images/profile.jpg', alt: 'Tamem portrait', aspectRatio: 'portrait' },
  { src: '/images/PomodoroSS.png?v=2', alt: 'PomodoroTimer interface', aspectRatio: 'square' },
  { src: '/images/pfp2.jpg', alt: 'Tamem secondary portrait', aspectRatio: 'portrait' },
  { src: '/images/creature-agent.jpg', alt: 'CreatureAgent 3D scene', aspectRatio: 'square' },
  { src: '/images/PomodoroSS.png?v=2', alt: 'PomodoroTimer view', aspectRatio: 'landscape' },
]

const INSTALL_COMMAND = 'npx shadcn@latest add DevTamem/squash-ui/squash-button'
const MORPH_BEATS = ['Like the motion?', 'I built it.']

function RevealContent({ isInView }: { isInView: boolean }) {
  return (
    <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-6 text-center">
      <div className="mb-8 flex w-full max-w-3xl items-center justify-between border-b border-zinc-300/80 pb-3 text-[11px] font-medium uppercase tracking-[0.22em] text-zinc-500">
        <span>04 / THE PLOT TWIST</span>
        <span>OPEN-SOURCE MOTION LIBRARY</span>
      </div>

      <PeelText
        as="p"
        text="FOURTH WALL BREAK"
        colors={['#d4d4d8', '#71717a', '#18181b']}
        stagger={0.035}
        feel="snappy"
        className="text-xs font-semibold uppercase tracking-[0.28em] text-zinc-500"
      />

      <div className="mt-6 flex min-h-[5.5rem] items-center justify-center sm:min-h-[7rem]">
        {isInView ? (
          <MorphText
            as="h2"
            texts={MORPH_BEATS}
            morphTime={1}
            cooldownTime={2}
            className="font-heading text-4xl font-bold tracking-[-0.04em] text-zinc-950 sm:text-6xl md:text-7xl"
          />
        ) : (
          <h2 className="font-heading text-4xl font-bold tracking-[-0.04em] text-zinc-950 sm:text-6xl md:text-7xl">
            {MORPH_BEATS[0]}
          </h2>
        )}
      </div>

      <p className="mt-6 max-w-xl text-sm leading-relaxed text-zinc-600 sm:text-base">
        Every scroll cut, spring transition, and tactile press on this site is
        powered by <span className="font-semibold text-zinc-950">Squash UI</span>{' '}
        — my copy-paste motion primitives library for React.
      </p>

      <div className="mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
        <a
          href="https://squash-ui.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto"
        >
          <SquashButton
            variant="primary"
            size="lg"
            feel="playful"
            className="w-full border-zinc-950 bg-zinc-950 text-zinc-50 hover:bg-zinc-800 sm:w-auto"
          >
            Explore Squash UI
            <ArrowUpRight className="h-4 w-4" />
          </SquashButton>
        </a>

        <PopCopyButton
          value={INSTALL_COMMAND}
          label={INSTALL_COMMAND}
          copiedLabel="Copied to clipboard"
          variant="secondary"
          size="lg"
          feel="playful"
          className="w-full max-w-full overflow-hidden border-zinc-300 bg-white font-mono text-[11px] text-zinc-900 hover:bg-zinc-100 sm:w-auto sm:text-xs"
        />
      </div>
    </div>
  )
}

function DesktopRevealStage({ smoothProgress }: ScrollStageContextValue) {
  const triggerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(triggerRef, { once: true, amount: 0.35 })

  // Clean dark-to-light entry (0.00–0.14), long quiet hold, clean exit back to dark (0.86–1.00)
  const lightCanvasOpacity = useTransform(
    smoothProgress,
    [0, 0.14, 0.86, 1],
    [0, 1, 1, 0],
  )
  const contentY = useTransform(smoothProgress, [0.08, 0.22, 0.82, 0.96], [24, 0, 0, -24])
  const contentOpacity = useTransform(smoothProgress, [0.08, 0.22, 0.82, 0.96], [0, 1, 1, 0])

  return (
    <div
      ref={triggerRef}
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-zinc-950"
    >
      {/* Light monochrome canvas fading cleanly in and back out to zinc-950 */}
      <motion.div
        style={{ opacity: lightCanvasOpacity }}
        className="absolute inset-0 bg-zinc-50 text-zinc-950 will-change-[opacity]"
      >
        {/* Subtle low-opacity monochrome ChromaWall background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.08]"
        >
          <ChromaWall
            images={CHROMA_IMAGES}
            columns={4}
            speed={18}
            gap={14}
            radius={8}
            pauseOnHover={false}
            dimOthers={false}
            squish={false}
            masked
            className="h-full w-full"
          />
        </div>

        {/* Crisp structural framing hairlines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mx-auto max-w-7xl border-x border-zinc-200/80"
        />
      </motion.div>

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 flex w-full items-center justify-center text-zinc-950 will-change-transform"
      >
        <RevealContent isInView={isInView} />
      </motion.div>
    </div>
  )
}

function MobileRevealFallback() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <div
      ref={ref}
      className="relative overflow-hidden border-y border-zinc-200 bg-zinc-50 py-24 text-zinc-950"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
      >
        <ChromaWall
          images={CHROMA_IMAGES}
          columns={2}
          speed={14}
          gap={10}
          radius={6}
          pauseOnHover={false}
          dimOthers={false}
          squish={false}
          masked
          className="h-full w-full"
        />
      </div>
      <RevealContent isInView={isInView} />
    </div>
  )
}

export function SquashRevealAct() {
  return (
    <ScrollStage
      id="squash-ui"
      desktopHeight="180vh"
      sticky
      className="bg-zinc-950"
      stickyClassName="bg-zinc-950"
      mobileChildren={<MobileRevealFallback />}
    >
      {(ctx) => <DesktopRevealStage {...ctx} />}
    </ScrollStage>
  )
}
