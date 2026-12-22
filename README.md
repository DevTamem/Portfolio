# Tamem Al Tamsha — Portfolio

A monochrome, scroll-driven motion-graphics portfolio built with **Next.js 16**, **TypeScript**, **Motion**, **Lenis**, and **[Squash UI](https://squash-ui.vercel.app)** — structured as a continuous 5-act showreel culminating in a fourth-wall reveal of my open-source motion primitives library.

**Live Site:** [portfolio-v2-lac.vercel.app](https://portfolio-v2-lac.vercel.app/) · **Motion Library:** [squash-ui.vercel.app](https://squash-ui.vercel.app)

---

## 5-Act Scroll Architecture

Each section is choreographed as an editorial camera cut in pure monochrome (`zinc-950` / `zinc-50`), using GPU-composited transforms and responsive mobile fallbacks:

| Act | Section | Primitives & Motion |
| :--- | :--- | :--- |
| **01. Cold Open** | Hero | `DepthText` 3D depth-of-field word arc (`zinc-950`) bridging into a full-bleed `ScrollRibbon` (`preset="wave"`) seam |
| **02. The Cut** | About | `InvertWalls` horizontal `mix-blend-difference` contrast flip into an asymmetric `zinc-50` split with `WashText` and a `clip-path` + parallax monochrome portrait |
| **03. The Reel** | Projects | `ScrollPortal` aperture expanding from `zinc-50` into a `zinc-950` alternating 2-column `ShiftCard` showcase with `DropBadge` and grayscale-to-color hover reveals |
| **04. The Plot Twist** | Squash UI | Dark-to-light fourth-wall reveal with low-opacity `ChromaWall` backdrop, `PeelText`, `MorphText` (`"Like the motion?"` → `"I built it."`), `SquashButton`, and `PopCopyButton` |
| **05. End Credits** | Contact | Monochrome director's sign-off with editorial portrait hover reveal, one-click email `PopCopyButton`, social `SquashButton` links, and Squash UI footer credit |

---

## Featured Projects

- **[CreatureAgent](https://github.com/DevTamem/CreatureAgent)** — A local-first, playable 3D virtual office bringing AI coding agents to life with React Three Fiber, Rapier 3D physics, Socket.IO, SQLite (WAL), and live ConPTY terminal streaming.
- **CampuFix** — A university campus maintenance and technician dispatch platform. Architected the modular-monolith Express 5 + Prisma 6 REST API on Supabase PostgreSQL with DB-backed RBAC, Google OAuth sync, row-level workflow locking, Idempotency-Key deduplication, and Vitest/Supertest concurrency suites.
- **[PomodoroTimer](https://github.com/DevTamem/PomodoroTimer)** ([Live Demo](https://devtamem.github.io/PomodoroTimer/)) — A tactile 50/10 productivity timer with a reactive mascot companion, Web Audio API cues, and session/streak tracking.
- **[Squash UI](https://squash-ui.vercel.app)** — My open-source copy-paste motion primitives library powering every scroll cut, spring transition, and tactile interaction across this portfolio.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS
- **Motion & Smooth Scroll:** `motion/react`, `lenis`, [Squash UI](https://squash-ui.vercel.app)
- **Icons:** Lucide React

### Performance & Accessibility Guardrails

- **Smooth Scrolling:** `SmoothScrollProvider` syncs Lenis with `requestAnimationFrame` and disables itself automatically when `prefers-reduced-motion: reduce` is enabled.
- **Reduced Motion:** Root layout is wrapped in `<MotionConfig reducedMotion="user">` with static fallbacks across every animated primitive.
- **Sticky Safety:** `<main className="overflow-x-clip">` prevents horizontal scrollbars from full-bleed SVGs without breaking `position: sticky`.
- **Responsive Mobile Fallbacks:** Viewports under `768px` collapse tall desktop scrub tracks into compact, auto-height `whileInView` sections.

---

## Project Structure

```text
app/
  globals.css          # Base styles, scrollbar rules, and CSS variable fallbacks
  layout.tsx           # Root layout, Google Fonts (Sora/Inter), SmoothScrollProvider
  page.tsx             # 5-act showreel composition
components/
  motion/              # ScrollStage sticky/mobile shell
  providers/           # SmoothScrollProvider (Lenis + MotionConfig)
  sections/            # hero-act, about-act, projects-act, squash-reveal-act, contact-act
  ui/                  # Installed Squash UI primitives
data/
  projects.ts          # Featured projects metadata & static image imports
lib/
  data.ts              # Social & profile metadata
  springs.ts           # Squash UI spring presets
  utils.ts             # Class merging utility (cn)
public/images/         # Personal portraits and project screenshots
```

---

## Local Development

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

```bash
# Type-check & production build
npx tsc --noEmit
npm run build
```

---

## Contact

- **Email:** altamshatamem@gmail.com
- **GitHub:** [@DevTamem](https://github.com/DevTamem)
- **LinkedIn:** [Tamem Al Tamsha](https://www.linkedin.com/in/tamem-al-tamsha-b33897385/)
- **Instagram:** [@devtamem](https://www.instagram.com/devtamem)
