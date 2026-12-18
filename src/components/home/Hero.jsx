import { ArrowRight } from 'lucide-react'
import { countries } from '../../data/countries.js'
import { quizQuestions } from '../../data/quiz.js'
import { sources } from '../../data/sources.js'
import { timeline } from '../../data/timeline.js'
import Button from '../ui/Button.jsx'
import Container from '../ui/Container.jsx'
import PitchLines from '../ui/PitchLines.jsx'

const stats = [
  { value: timeline.length, label: 'Milestones' },
  { value: countries.length, label: 'Countries' },
  { value: quizQuestions.length, label: 'Quiz questions' },
  { value: sources.length, label: 'Sources' },
]

/** Magazine-cover style opening section. */
export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-cream">
      <PitchLines className="absolute top-1/2 -right-1/4 -z-10 w-[130%] -translate-y-1/2 text-gold/15 lg:-right-10 lg:w-3/5" />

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

        <dl className="mt-16 grid grid-cols-2 gap-6 border-t border-gold/60 pt-6 sm:grid-cols-4">
          {stats.map(({ value, label }) => (
            <div key={label} className="flex flex-col">
              <dt className="order-2 text-sm uppercase tracking-wider">{label}</dt>
              <dd className="font-display text-4xl text-gold sm:text-5xl">{value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  )
}
