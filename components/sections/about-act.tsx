'use client'

import { useRef } from 'react'
import Image from 'next/image'
import {
  motion,
  useMotionTemplate,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { InvertWalls } from '@/components/ui/invert-walls'
import { WashText } from '@/components/ui/wash-text'
import {
  SCROLL_SPRING_CONFIG,
  useViewportFlags,
} from '@/components/motion/scroll-stage'

const ABOUT_ONE_LINER =
  'Software Engineering student obsessed with tactile interfaces, 3D worlds, and clean systems.'

const FOCUS_PILLARS = [
  { index: '01', label: 'Interfaces', detail: 'Motion-first React & Next.js' },
  { index: '02', label: '3D Worlds', detail: 'Three.js, R3F & spatial UI' },
  { index: '03', label: 'Systems', detail: 'TypeScript, Node & PostgreSQL' },
]

export function AboutAct() {
  const { isMobile } = useViewportFlags()
  const splitRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: splitRef,
    offset: ['start end', 'end start'],
  })

  const smoothProgress = useSpring(scrollYProgress, SCROLL_SPRING_CONFIG)

  // Vertical clip-path inset wipe (0.15–0.45) with clean hold plateau
  const wipeTop = useTransform(smoothProgress, [0.12, 0.42, 0.85, 1], [100, 0, 0, 0])
  const portraitClipPath = useMotionTemplate`inset(${wipeTop}% 0% 0% 0%)`

  // Subtle GPU-only y parallax drift on the portrait
  const portraitY = useTransform(smoothProgress, [0.12, 0.88], [28, -24])

  return (
    <div id="about" className="relative z-10 w-full">
      {/* Contrast Cut: InvertWalls sweeps cleanly from zinc-950 to light */}
      {isMobile ? (
        <section className="w-full border-b border-zinc-800 bg-zinc-950 px-6 py-16 text-zinc-50">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-6xl"
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-zinc-400">
              02 / THE CUT
            </p>
            <p className="mt-3 font-heading text-3xl font-bold uppercase tracking-[-0.03em] text-zinc-50">
              Tactile craft, engineered end to end.
            </p>
          </motion.div>
        </section>
      ) : (
        <InvertWalls
          axis="horizontal"
          scrollHeight="135vh"
          stickyClassName="h-[100dvh] bg-zinc-950 text-zinc-50"
          squish
          feel="playful"
          className="bg-zinc-950"
        >
          <div className="mx-auto flex w-full max-w-6xl flex-col items-center text-center">
            <span className="text-xs font-medium uppercase tracking-[0.28em] opacity-70">
              02 / THE CUT
            </span>
            <h2 className="mt-4 font-heading text-5xl font-bold uppercase leading-[0.95] tracking-[-0.04em] md:text-7xl lg:text-8xl">
              TACTILE SYSTEMS.
            </h2>
          </div>
        </InvertWalls>
      )}

      {/* Editorial Split on clean zinc-50 canvas */}
      <section
        ref={splitRef}
        className="relative w-full border-t border-zinc-200 bg-zinc-50 text-zinc-950"
      >
        <div className="mx-auto max-w-7xl border-x border-zinc-200/80 px-6 py-20 md:px-12 md:py-32">
          <div className="mb-12 flex items-center justify-between border-b border-zinc-200 pb-4 text-[11px] font-medium uppercase tracking-[0.22em] text-zinc-500">
            <span>02 — PROFILE</span>
            <span>OSTIM TECHNICAL UNIVERSITY • TÜRKIYE</span>
          </div>

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Column: WashText one-liner + structural pillars */}
            <div className="flex flex-col gap-10 lg:col-span-7">
              <WashText
                as="h2"
                trigger="inView"
                baseColor="#09090b"
                colors={['#d4d4d8', '#71717a', '#18181b']}
                duration={2.6}
                delay={0.15}
                className="font-heading text-3xl font-semibold leading-[1.14] tracking-[-0.03em] text-zinc-950 sm:text-4xl lg:text-5xl"
              >
                {ABOUT_ONE_LINER}
              </WashText>

              <div className="grid grid-cols-1 gap-px border border-zinc-200 bg-zinc-200 sm:grid-cols-3">
                {FOCUS_PILLARS.map((pillar) => (
                  <div
                    key={pillar.index}
                    className="flex flex-col justify-between gap-4 bg-zinc-50 p-5"
                  >
                    <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-400">
                      {pillar.index}
                    </span>
                    <div>
                      <p className="font-heading text-sm font-semibold uppercase tracking-[0.06em] text-zinc-950">
                        {pillar.label}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                        {pillar.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Tall monochrome portrait with clip-path wipe + y parallax */}
            <div className="lg:col-span-5">
              {isMobile ? (
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="relative aspect-[3/4] w-full overflow-hidden rounded-sm border border-zinc-300 bg-zinc-200"
                >
                  <Image
                    src="/images/profile.jpg"
                    alt="Tamem Al Tamsha portrait"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover grayscale contrast-125"
                    priority={false}
                  />
                </motion.div>
              ) : (
                <motion.div
                  style={{ clipPath: portraitClipPath }}
                  className="relative aspect-[3/4] w-full overflow-hidden rounded-sm border border-zinc-300 bg-zinc-200 will-change-[clip-path]"
                >
                  <motion.div
                    style={{ y: portraitY }}
                    className="relative -inset-y-8 h-[calc(100%+4rem)] w-full will-change-transform"
                  >
                    <Image
                      src="/images/profile.jpg"
                      alt="Tamem Al Tamsha portrait"
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover grayscale contrast-125"
                      priority={false}
                    />
                  </motion.div>
                </motion.div>
              )}

              <div className="mt-3 flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-500">
                <span>TAMEM AL TAMSHA</span>
                <span>FRAME 02 / MONO</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
