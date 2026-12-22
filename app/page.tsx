import { HeroAct } from '@/components/sections/hero-act'
import { AboutAct } from '@/components/sections/about-act'
import { ProjectsAct } from '@/components/sections/projects-act'
import { SquashRevealAct } from '@/components/sections/squash-reveal-act'
import { ContactAct } from '@/components/sections/contact-act'

export default function Home() {
  return (
    <div className="bg-zinc-950 text-zinc-50">
      <HeroAct />
      <AboutAct />
      <ProjectsAct />
      <SquashRevealAct />
      <ContactAct />
    </div>
  )
}
