'use client'

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import {
  motion,
  useScroll,
  useSpring,
  type MotionValue,
  type UseScrollOptions,
} from 'motion/react'
import { cn } from '@/lib/utils'

export const SCROLL_SPRING_CONFIG = {
  stiffness: 120,
  damping: 24,
  restDelta: 0.001,
} as const

export interface ScrollStageContextValue {
  scrollYProgress: MotionValue<number>
  smoothProgress: MotionValue<number>
  isMobile: boolean
  isCoarsePointer: boolean
}

const ScrollStageContext = createContext<ScrollStageContextValue | null>(null)

export function useScrollStage(): ScrollStageContextValue {
  const ctx = useContext(ScrollStageContext)
  if (!ctx) {
    throw new Error('useScrollStage must be used within a <ScrollStage>')
  }
  return ctx
}

export function useViewportFlags() {
  const [isMobile, setIsMobile] = useState(false)
  const [isCoarsePointer, setIsCoarsePointer] = useState(false)

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 767px)')
    const pointerQuery = window.matchMedia('(pointer: coarse)')

    const update = () => {
      setIsMobile(mobileQuery.matches)
      setIsCoarsePointer(pointerQuery.matches)
    }

    update()
    mobileQuery.addEventListener('change', update)
    pointerQuery.addEventListener('change', update)

    return () => {
      mobileQuery.removeEventListener('change', update)
      pointerQuery.removeEventListener('change', update)
    }
  }, [])

  return { isMobile, isCoarsePointer }
}

interface ScrollStageProps {
  id?: string
  /** Desktop container height (e.g. "150vh", "180vh", "320vh", "200vh") */
  desktopHeight?: string
  /** Whether to pin children inside a sticky 100vh viewport on desktop (default: true) */
  sticky?: boolean
  /** Framer Motion useScroll offset tuple (default: ["start start", "end end"]) */
  scrollOffset?: UseScrollOptions['offset']
  /** Outer <section> classes */
  className?: string
  /** Desktop sticky viewport wrapper classes */
  stickyClassName?: string
  /** Mobile fallback wrapper classes */
  mobileClassName?: string
  /** Optional dedicated compact layout for mobile viewports (<768px) */
  mobileChildren?: ReactNode
  children: ReactNode | ((ctx: ScrollStageContextValue) => ReactNode)
}

export function ScrollStage({
  id,
  desktopHeight = '150vh',
  sticky = true,
  scrollOffset = ['start start', 'end end'],
  className,
  stickyClassName,
  mobileClassName,
  mobileChildren,
  children,
}: ScrollStageProps) {
  const containerRef = useRef<HTMLElement>(null)
  const { isMobile, isCoarsePointer } = useViewportFlags()

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: scrollOffset,
  })

  const smoothProgress = useSpring(scrollYProgress, SCROLL_SPRING_CONFIG)

  const contextValue: ScrollStageContextValue = {
    scrollYProgress,
    smoothProgress,
    isMobile,
    isCoarsePointer,
  }

  const resolvedChildren =
    typeof children === 'function' ? children(contextValue) : children

  const useStickyDesktop = sticky && !isMobile

  return (
    <ScrollStageContext.Provider value={contextValue}>
      <section
        id={id}
        ref={containerRef}
        style={useStickyDesktop ? { height: desktopHeight } : undefined}
        className={cn(
          'relative w-full',
          !useStickyDesktop && 'h-auto',
          className,
        )}
      >
        {useStickyDesktop ? (
          <div
            className={cn(
              'sticky top-0 h-screen w-full overflow-x-clip',
              stickyClassName,
            )}
          >
            {resolvedChildren}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className={cn('w-full', mobileClassName)}
          >
            {mobileChildren ?? resolvedChildren}
          </motion.div>
        )}
      </section>
    </ScrollStageContext.Provider>
  )
}
