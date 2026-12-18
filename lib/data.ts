import {
  Code2,
  Server,
  Wrench,
  Database,
  Globe,
  FileJson,
  Palette,
  GitBranch,
  Terminal,
  Box,
  Layers,
  Sparkles,
  Zap,
  Shield,
  ShieldCheck,
  Radio,
  Webhook,
  FlaskConical,
  Bot,
} from 'lucide-react'

export type Skill = {
  name: string
  icon: React.ComponentType<{ className?: string }>
}

export type SkillCategory = {
  title: string
  skills: Skill[]
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend',
    skills: [
      { name: 'React', icon: Code2 },
      { name: 'Next.js', icon: Layers },
      { name: 'TypeScript', icon: FileJson },
      { name: 'JavaScript', icon: Globe },
      { name: 'Tailwind CSS', icon: Palette },
      { name: 'Three.js / R3F', icon: Box },
      { name: 'Framer Motion', icon: Sparkles },
      { name: 'Vite', icon: Zap },
      { name: 'HTML & CSS', icon: Palette },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node.js', icon: Server },
      { name: 'Express', icon: Server },
      { name: 'Prisma', icon: Database },
      { name: 'PostgreSQL', icon: Database },
      { name: 'Supabase', icon: Shield },
      { name: 'SQLite', icon: Database },
      { name: 'MongoDB', icon: Database },
      { name: 'Socket.IO', icon: Radio },
      { name: 'REST & OpenAPI', icon: Webhook },
      { name: 'Zod', icon: ShieldCheck },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git & GitHub', icon: GitBranch },
      { name: 'Vitest & Supertest', icon: FlaskConical },
      { name: 'AI / LLM APIs', icon: Bot },
      { name: 'ConPTY / node-pty', icon: Terminal },
      { name: 'VS Code', icon: Terminal },
      { name: 'npm', icon: Wrench },
    ],
  },
]

export type Project = {
  title: string
  description: string
  longDescription?: string
  image?: string
  technologies: {
    category: string
    items: string[]
  }[]
  links: {
    github?: string
    live?: string
  }
  featured?: boolean
  inProgress?: boolean
}

export const projects: Project[] = [
  {
    title: 'CreatureAgent',
    description: 'A 3D virtual office bringing local AI coding agents to life',
    longDescription:
      'AI Creature Office replaces static agent dashboards with a local-first, playable 3D workspace. Hire cartoon AI creatures across 6 cel-shaded rooms with Rapier 3D physics, assign tasks from a 3D Kanban board, and watch live ConPTY CLI coding sessions stream onto 3D workstation monitors and slide-over terminals.',
    image: '/images/creature-agent.jpg',
    featured: true,
    technologies: [
      {
        category: '3D & Frontend',
        items: ['React 19', 'TypeScript', 'Three.js / R3F', 'Rapier 3D', 'Vite', 'xterm.js', 'Web Audio API'],
      },
      {
        category: 'Backend & Realtime',
        items: ['Node.js', 'Express 5', 'Socket.IO', 'SQLite (WAL)', 'node-pty (ConPTY)', 'Zod'],
      },
      {
        category: 'Tooling',
        items: ['npm Workspaces', 'Vitest', 'ESLint'],
      },
    ],
    links: {
      github: 'https://github.com/DevTamem/CreatureAgent',
    },
  },
  {
    title: 'CampuFix',
    description: 'University campus maintenance management platform (Backend Developer)',
    longDescription:
      'A full-stack campus facility maintenance platform for structured issue reporting, role-based triage & technician dispatch, and privacy-preserving repair tracking. As the Backend Developer on a 6-person team, I architected and implemented the Express 5 + Prisma modular-monolith REST API with Supabase PostgreSQL, DB-backed RBAC & Google OAuth sync, PostgreSQL row-level workflow locking, Idempotency-Key deduplication, private sanitized attachment storage, and Vitest/Supertest concurrency suites.',
    featured: true,
    inProgress: true,
    technologies: [
      {
        category: 'Backend & Data',
        items: ['Node.js', 'Express 5', 'TypeScript', 'Prisma 6', 'PostgreSQL (Supabase)', 'Zod 4'],
      },
      {
        category: 'Security & Storage',
        items: ['Supabase Auth & OAuth', 'RBAC', 'Row-Level Locking', 'Private Storage', 'Sharp', 'Nodemailer'],
      },
      {
        category: 'Testing & Contracts',
        items: ['OpenAPI 3', 'Vitest', 'Supertest', 'Audit Logs'],
      },
    ],
    links: {},
  },
  {
    title: 'Pomodoro Timer',
    description: 'A cute productivity timer with an adorable mascot companion',
    longDescription:
      'A cute, React-based web application built with Vite to help users master the 50/10 Productivity Technique. Focus for 50 minutes, rest for 10, and maintain your peak flow state with an adorable mascot companion.',
    image: '/images/PomodoroSS.png',
    technologies: [
      {
        category: 'Frontend',
        items: ['React 19', 'Vite 8', 'Lucide React', 'CSS3 Animations'],
      },
      {
        category: 'Features',
        items: ['Web Audio API', 'Session Tracking', 'Streak Counter', 'Custom Timers'],
      },
    ],
    links: {
      github: 'https://github.com/DevTamem/PomodoroTimer',
      live: 'https://devtamem.github.io/PomodoroTimer/',
    },
  },
]

export const socialLinks = {
  github: 'https://github.com/DevTamem',
  linkedin: 'https://www.linkedin.com/in/tamem-al-tamsha-b33897385/',
  instagram: 'https://www.instagram.com/devtamem',
  email: 'altamshatamem@gmail.com',
}

export const personalInfo = {
  name: 'Tamem Al Tamsha',
  title: 'Software Engineering Student',
  university: 'Ostim Technical University',
  location: 'Türkiye',
  bio: `I'm a Software Engineering student passionate about building real-world applications
        and continuously improving my development skills. I love turning ideas into code and
        creating things that make a difference.`,
  aboutMe: `As a curious developer, I spend my time exploring new technologies and building
            projects that challenge me to grow. I believe in learning by doing, and every
            project is an opportunity to discover something new. When I'm not coding, I'm
            probably thinking about my next project or exploring the latest in web development.`,
}
