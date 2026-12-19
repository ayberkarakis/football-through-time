import { ArrowRight } from 'lucide-react'
import { sourcesById } from '../../data/sources.js'
import { timeline } from '../../data/timeline.js'
import Button from '../ui/Button.jsx'
import Citation from '../ui/Citation.jsx'
import Container from '../ui/Container.jsx'
import { CornerArc } from '../ui/Motifs.jsx'
import Photo from '../ui/Photo.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

// Three turning points: professional football, the first World Cup, and modern technology.
const featuredIds = ['professionalism', 'world-cup-1930', 'var']
const featured = featuredIds.map((id) => timeline.find((event) => event.id === id))

export default function FeaturedEvents() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          title="Three turning points"
          intro="From the first professional league to the first World Cup to video replays, a few moments changed how football is run, played and judged."
        />
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {featured.map((event) => (
            <li key={event.id} className="relative isolate flex flex-col overflow-hidden border-t-4 border-forest bg-parchment p-6">
              <CornerArc className="absolute top-0 right-0 -z-10 size-20 text-navy/15" />
              <Photo id={event.image} className="mb-5" />
              <p className="font-display text-3xl text-forest">{event.year}</p>
              <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-bronze">
                {event.dateLabel}
              </p>
              <h3 className="mt-4 text-2xl leading-tight">{event.title}</h3>
              <p className="mt-3 flex-1 leading-relaxed">{event.summary}</p>
              <p className="mt-4 flex flex-wrap gap-x-2">
                {event.sourceIds.map((id) => (
                  <Citation key={id} source={sourcesById[id]} />
                ))}
              </p>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <Button to="/timeline">
            See the full timeline <ArrowRight className="size-5" aria-hidden="true" />
          </Button>
        </div>
      </Container>
    </section>
  )
}
