import { ArrowRight } from 'lucide-react'
import { countries } from '../../data/countries.js'
import { quizQuestions } from '../../data/quiz.js'
import { sources } from '../../data/sources.js'
import { timeline } from '../../data/timeline.js'
import Button from '../ui/Button.jsx'
import Container from '../ui/Container.jsx'
import { FootballMark, StadiumTiers } from '../ui/Motifs.jsx'
import PitchLines from '../ui/PitchLines.jsx'

const stats = [
  { value: timeline.length, label: 'Milestones' },
  { value: countries.length, label: 'Countries' },
  { value: quizQuestions.length, label: 'Quiz questions' },
  { value: sources.length, label: 'Sources' },
]

/** Magazine-cover opening: a floodlit stadium with a pitch laid out in perspective. */
export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-cream">
      {/* Atmosphere: floodlights, stand tiers, mown bands and a pitch in perspective. */}
      <div aria-hidden="true" className="floodlights absolute inset-0 -z-10" />
      <div aria-hidden="true" className="mown-stripes-dark absolute inset-x-0 bottom-0 -z-10 h-2/3 [mask-image:linear-gradient(to_top,black,transparent)]" />
      <StadiumTiers className="absolute inset-x-0 top-0 -z-10 h-40 w-full text-cream/15 sm:h-56" />
      <div
        aria-hidden="true"
        className="absolute -right-[40%] bottom-40 -z-10 w-[150%] [mask-image:linear-gradient(to_bottom,transparent,black_55%)] [transform-origin:50%_100%] [transform:perspective(900px)_rotateX(52deg)] sm:bottom-28 lg:-right-[3%] lg:bottom-24 lg:w-[56%]"
      >
        <PitchLines stripes className="w-full text-gold/70" />
      </div>
      <FootballMark
        strokeWidth={0.9}
        className="absolute top-20 -right-6 -z-10 hidden size-60 -rotate-12 text-gold/30 lg:block xl:right-16"
      />

      <Container className="pt-12 pb-16 sm:pt-16 sm:pb-24">
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1 border-y border-gold/60 py-2 text-xs font-semibold uppercase tracking-widest text-gold sm:text-sm">
          <span>An interactive history</span>
          <span aria-hidden="true">&middot;</span>
          <span>HCIV102 project</span>
        </p>

        <h1 className="mt-10 max-w-4xl text-hero">
          Football <span className="text-gold">Through</span> Time
        </h1>

        <p className="mt-8 max-w-xl text-lg leading-relaxed sm:text-xl">
          From medieval folk games to a global industry: how football was
          invented, who was allowed to play, and what changed along the way.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <Button to="/timeline" variant="gold">
            Start the timeline <ArrowRight className="size-5" aria-hidden="true" />
          </Button>
          <Button to="/quiz" variant="outline">
            Take the quiz
          </Button>
        </div>

        {/* Scoreboard-style figures. */}
        <dl className="mt-16 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {stats.map(({ value, label }) => (
            <div
              key={label}
              className="flex flex-col border border-gold/50 bg-navy/80 px-4 py-3 shadow-[inset_0_-3px_0_0_rgb(194_161_77/0.35)]"
            >
              <dt className="order-2 text-xs uppercase tracking-widest sm:text-sm">{label}</dt>
              <dd className="font-display text-4xl text-gold tabular-nums sm:text-5xl">{value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  )
}
