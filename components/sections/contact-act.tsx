'use client'

import Image from 'next/image'
import { ArrowUp, ArrowUpRight, Github, Instagram, Linkedin } from 'lucide-react'
import { motion } from 'motion/react'
import { SquashButton } from '@/components/ui/squash-button'
import { PopCopyButton } from '@/components/ui/pop-copy-button'
import { socialLinks } from '@/lib/data'
import pfp2Img from '@/public/images/pfp2.jpg'

const SOCIAL_ITEMS = [
  { label: 'GitHub', href: socialLinks.github, icon: Github },
  { label: 'LinkedIn', href: socialLinks.linkedin, icon: Linkedin },
  { label: 'Instagram', href: socialLinks.instagram, icon: Instagram },
]

export function ContactAct() {
  const handleBackToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <footer
      id="contact"
      className="dark relative flex min-h-screen w-full flex-col justify-between border-t border-zinc-800/80 bg-zinc-950 text-zinc-50"
    >
      {/* Subtle architectural grid frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto max-w-7xl border-x border-zinc-800/50"
      />

      {/* Top editorial bar */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between border-b border-zinc-800/70 px-6 py-6 text-[11px] font-medium uppercase tracking-[0.22em] text-zinc-400 md:px-10">
        <span>05 / END CREDITS</span>
        <span className="hidden sm:inline">ANKARA, TÜRKIYE</span>
        <span>OPEN TO OPPORTUNITIES</span>
      </div>

      {/* Main Contact Sign-Off */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto my-auto w-full max-w-7xl px-6 py-20 md:px-10 md:py-28"
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Director's Sign-Off Editorial Portrait (pfp2.jpg) */}
          <div className="group flex flex-col gap-3 sm:max-w-xs lg:col-span-4 lg:max-w-none">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-zinc-800 bg-zinc-900">
              <Image
                src={pfp2Img}
                alt="Tamem Al Tamsha sign-off portrait"
                fill
                sizes="(max-width: 1024px) 320px, 30vw"
                className="object-cover scale-[1.03] grayscale contrast-125 transition-[filter,transform] duration-500 ease-out group-hover:scale-100 group-hover:grayscale-0"
              />
            </div>
            <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-500">
              <span>TAMEM AL TAMSHA</span>
              <span>FIN.</span>
            </div>
          </div>

          {/* Right: Direct Email Copy + Social SquashButtons */}
          <div className="flex flex-col gap-8 lg:col-span-8">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.26em] text-zinc-400">
                GET IN TOUCH
              </p>
              <h2 className="mt-4 font-heading text-4xl font-bold uppercase leading-[0.96] tracking-[-0.04em] text-zinc-50 sm:text-6xl lg:text-7xl">
                LET&apos;S BUILD
                <br />
                SOMETHING TACTILE.
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                Available for software engineering internships, frontend motion
                systems, and full-stack product builds.
              </p>
            </div>

            {/* Email PopCopyButton + Direct Mailto */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <PopCopyButton
                value={socialLinks.email}
                label={socialLinks.email}
                copiedLabel="Email copied"
                variant="primary"
                size="lg"
                feel="playful"
                className="w-full font-mono text-xs sm:w-auto sm:text-sm"
              />

              <a
                href={`mailto:${socialLinks.email}`}
                className="w-full sm:w-auto"
              >
                <SquashButton
                  variant="secondary"
                  size="lg"
                  feel="playful"
                  className="w-full sm:w-auto"
                >
                  Send Email
                  <ArrowUpRight className="h-4 w-4" />
                </SquashButton>
              </a>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap items-center gap-3 border-t border-zinc-800/80 pt-6">
              {SOCIAL_ITEMS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <SquashButton variant="ghost" size="md" feel="snappy">
                    <Icon className="h-4 w-4" />
                    <span>{label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                  </SquashButton>
                </a>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Footer Credit Bar */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-4 border-t border-zinc-800/80 px-6 py-6 text-xs text-zinc-500 sm:flex-row md:px-10">
        <span>© {new Date().getFullYear()} Tamem Al Tamsha</span>

        <button
          type="button"
          onClick={handleBackToTop}
          className="group inline-flex cursor-pointer items-center gap-1.5 bg-transparent p-0 font-medium uppercase tracking-[0.18em] text-zinc-400 transition-colors hover:text-zinc-50 focus-visible:outline-none focus-visible:text-zinc-50"
        >
          <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          <span>Back to top</span>
        </button>

        <a
          href="https://squash-ui.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-medium tracking-[0.04em] text-zinc-400 transition-colors hover:text-zinc-50"
        >
          <span>Motion powered by Squash UI</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  )
}
