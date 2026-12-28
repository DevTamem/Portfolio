import type { StaticImageData } from 'next/image'
import creatureAgentImg from '@/public/images/creature-agent.jpg'
import pomodoroImg from '@/public/images/PomodoroSS.png'
import bezierImg from '@/public/images/BezierSS.png'
import lineImg from '@/public/images/LineSS.png'

export interface PortfolioProject {
  id: string
  index: string
  title: string
  pitch: string
  description: string
  status: string
  stack: string[]
  image?: StaticImageData
  links: {
    github?: string
    live?: string
  }
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'creature-agent',
    index: '01',
    title: 'CreatureAgent',
    pitch: 'A 3D virtual office bringing local AI coding agents to life.',
    description:
      'Local-first playable 3D workspace built with React Three Fiber and Rapier physics. Hire cartoon AI creatures across six cel-shaded rooms, assign tasks on a 3D Kanban board, and stream live ConPTY CLI coding sessions onto workstation monitors.',
    status: 'Featured',
    stack: ['React', 'TypeScript', 'Three.js / R3F', 'Rapier 3D', 'Socket.IO', 'node-pty'],
    image: creatureAgentImg,
    links: {
      github: 'https://github.com/DevTamem/CreatureAgent',
    },
  },
  {
    id: 'campufix',
    index: '02',
    title: 'CampuFix',
    pitch: 'University campus maintenance and technician dispatch platform.',
    description:
      'Modular-monolith Express 5 + Prisma REST API on Supabase PostgreSQL with DB-backed RBAC, Google OAuth sync, row-level workflow locking, Idempotency-Key deduplication, private sanitized attachment storage, and Vitest/Supertest concurrency suites.',
    status: 'In Progress',
    stack: ['Node.js', 'Express 5', 'TypeScript', 'Prisma 6', 'PostgreSQL', 'Zod'],
    links: {},
  },
  {
    id: 'pomodoro-timer',
    index: '03',
    title: 'PomodoroTimer',
    pitch: 'A tactile 50/10 productivity timer with a reactive mascot companion.',
    description:
      'Focused deep-work timer engineered around the 50/10 cadence with synthesized Web Audio cues, streak tracking, customizable session loops, and crisp micro-animations.',
    status: 'Live',
    stack: ['React', 'Vite', 'Lucide', 'Web Audio API', 'CSS Animations'],
    image: pomodoroImg,
    links: {
      github: 'https://github.com/DevTamem/PomodoroTimer',
      live: 'https://devtamem.github.io/PomodoroTimer/',
    },
  },
  {
    id: 'bezier',
    index: '04',
    title: 'Bezier',
    pitch: 'An infinite-looping scroll experiment sculpted by unseen vector cursors.',
    description:
      "A minimalist, infinite-looping scroll experience where anonymous vector cursors sculpt custom typography, bend optical Bézier waves, and forge the site's emblem.",
    status: 'Live',
    stack: ['Next.js', 'TypeScript', 'Tailwind', 'Motion', 'Lenis', 'SVG'],
    image: bezierImg,
    links: {
      github: 'https://github.com/DevTamem/bezier',
      live: 'https://bezier-line.vercel.app',
    },
  },
  {
    id: 'line',
    index: '05',
    title: 'Line',
    pitch: 'A scroll-driven monochrome study in kinetic typography and visual morphing.',
    description:
      'A continuous scroll-driven visual experience built around kinetic typography, a cursor-tracking line-to-eye morph, and monochrome editorial photography.',
    status: 'Live',
    stack: ['Next.js', 'TypeScript', 'Tailwind', 'Motion', 'Lenis'],
    image: lineImg,
    links: {
      github: 'https://github.com/DevTamem/Line',
      live: 'https://liine.vercel.app',
    },
  },
  {
    id: 'beck',
    index: '06',
    title: 'Beck',
    pitch: 'A lightweight desktop voice-assistant pill routing spoken commands to local CLI agents.',
    description:
      'Local-first desktop voice overlay built with Rust and Tauri. Pairs custom wake-word detection with Whisper transcription and local Kokoro ONNX text-to-speech to route spoken commands directly into local CLI agents.',
    status: 'Desktop',
    stack: ['Rust', 'Tauri', 'React', 'TypeScript', 'Whisper', 'Kokoro ONNX'],
    links: {
      github: 'https://github.com/DevTamem/beck',
    },
  },
]
