import { ArrowRight, BookOpen, Cpu, Globe, History, Trophy, Users } from 'lucide-react'
import { Link } from 'react-router'
import { navItems } from '../../data/navigation.js'
import Container from '../ui/Container.jsx'
import { PenaltyArea } from '../ui/Motifs.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

const icons = { History, Globe, Users, Cpu, Trophy, BookOpen }

/** Magazine-style table of contents linking to every section. */
export default function Contents() {
  return (
    <section className="relative isolate overflow-hidden bg-parchment py-16 sm:py-24">
      <PenaltyArea className="absolute -top-8 -right-12 -z-10 w-96 text-navy/[.06]" />
      <Container>
        <SectionHeading
          title="In this issue"
          intro="Six sections, from the first rules to the latest technology."
        />
        <ol className="mt-10 border-b border-navy/30">
          {navItems.map(({ to, label, description, icon }, index) => {
            const Icon = icons[icon]
            return (
              <li key={to} className="border-t border-navy/30">
                <Link
                  to={to}
                  className="group grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-1 py-6 transition-colors hover:bg-cream sm:gap-x-8 sm:px-4"
                >
                  <span
                    className="w-11 font-display text-3xl text-bronze sm:w-20 sm:text-5xl"
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span>
                    <span className="flex items-center gap-3 font-display text-2xl sm:text-3xl">
                      {label}
                      <Icon className="size-5 text-forest" aria-hidden="true" />
                    </span>
                    <span className="mt-1 block">{description}</span>
                  </span>
                  <ArrowRight
                    className="size-6 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            )
          })}
        </ol>
      </Container>
    </section>
  )
}
