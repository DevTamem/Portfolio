'use client'

import { motion } from 'motion/react'
import { DepthText } from '@/components/ui/depth-text'
import { ScrollRibbon } from '@/components/ui/scroll-ribbon'
import { useViewportFlags } from '@/components/motion/scroll-stage'

const HERO_WORDS = [
  'TAMEM AL TAMSHA',
  'SOFTWARE ENGINEER',
  'MOTION & 3D',
  'CLEAN SYSTEMS',
]

const RIBBON_COPY = 'FULL-STACK • MOTION • 3D • SYSTEMS •'

export function HeroAct() {
  const { isMobile } = useViewportFlags()

  return (
    <div id="hero" className="dark relative w-full bg-zinc-950 text-zinc-50">
      {/* Subtle architectural grid hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 mx-auto max-w-7xl border-x border-zinc-800/50"
      >
        <div className="absolute inset-y-0 left-1/2 hidden w-px -translate-x-1/2 bg-zinc-800/40 md:block" />
      </div>

      {/* Top editorial frame header */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 mx-auto flex max-w-7xl items-center justify-between border-b border-zinc-800/60 px-6 py-6 text-[11px] font-medium uppercase tracking-[0.22em] text-zinc-400 md:px-10">
        <span>01 / COLD OPEN</span>
        <span>TAMEM AL TAMSHA</span>
      </div>

      {isMobile ? (
        <section className="relative z-10 flex min-h-[86svh] w-full flex-col justify-between px-6 pb-12 pt-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="my-auto flex flex-col gap-6"
          >
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-zinc-400">
              Software Engineering Student
            </p>
            <h1 className="font-heading text-5xl font-bold uppercase leading-[1.02] tracking-[-0.04em] text-zinc-50">
              Tamem
              <br />
              Al Tamsha
            </h1>
            <p className="max-w-xs pt-3 text-sm leading-relaxed text-zinc-400">
              Tactile interfaces, 3D worlds, and clean full-stack systems.
            </p>
          </motion.div>

          <div className="flex items-center justify-between border-t border-zinc-800/70 pt-4 text-[11px] uppercase tracking-[0.2em] text-zinc-500">
            <span>Scroll to explore</span>
            <span>↓</span>
          </div>
        </section>
      ) : (
        <div className="relative z-10">
          <DepthText
            words={HERO_WORDS}
            scrollHeight="220vh"
            stickyClassName="h-[100dvh] bg-zinc-950 px-8 md:px-14"
            spread={210}
            perspective={1100}
            squish
            showProgress
            progressPosition="right"
            feel="playful"
            className="bg-zinc-950"
            wordClassName="font-heading text-5xl md:text-7xl lg:text-8xl font-bold uppercase leading-[1.08] tracking-[-0.04em] text-zinc-50"
          />

          {/* Bottom scroll cue anchored above the ribbon seam */}
          <div className="pointer-events-none absolute inset-x-0 bottom-24 z-20 mx-auto flex max-w-7xl items-center justify-between px-6 text-[11px] font-medium uppercase tracking-[0.22em] text-zinc-500 md:px-10">
            <span>SCROLL TO SCRUB</span>
            <span>ACT 01 → ACT 02</span>
          </div>
        </div>
      )}

      {/* Bottom-seam ScrollRibbon wave bridge into Act 2 (full-bleed right-to-left) */}
      <div className="relative z-20 w-full border-y border-zinc-800/80 bg-zinc-950 py-2 md:py-4">
        <ScrollRibbon
          preset="wave"
          tone="mono"
          minWidth={5}
          maxWidth={24}
          squish
          feel="playful"
          offset={['start 92%', 'end 25%']}
          className="w-full"
          svgClassName="w-full h-auto text-zinc-800"
        >
          <div className="border border-zinc-800 bg-zinc-950/90 px-4 py-2 text-center md:px-6 md:py-2.5">
            <span className="font-heading text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-50 sm:text-xs md:text-sm">
              {RIBBON_COPY}
            </span>
          </div>
        </ScrollRibbon>
      </div>
    </div>
  )
}
