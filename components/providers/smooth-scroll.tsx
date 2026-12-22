'use client'

import { useEffect, type ReactNode } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { MotionConfig } from 'motion/react'

interface SmoothScrollProviderProps {
  children: ReactNode
}

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let lenis: Lenis | null = null
    let rafId: number | null = null

    const stopLenis = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId)
        rafId = null
      }
      if (lenis) {
        lenis.destroy()
        lenis = null
      }
    }

    const startLenis = () => {
      if (motionQuery.matches || lenis) return

      lenis = new Lenis({
        lerp: 0.1,
        smoothWheel: true,
      })

      const raf = (time: number) => {
        lenis?.raf(time)
        rafId = requestAnimationFrame(raf)
      }

      rafId = requestAnimationFrame(raf)
    }

    const handlePreferenceChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        stopLenis()
      } else {
        startLenis()
      }
    }

    startLenis()
    motionQuery.addEventListener('change', handlePreferenceChange)

    return () => {
      motionQuery.removeEventListener('change', handlePreferenceChange)
      stopLenis()
    }
  }, [])

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
