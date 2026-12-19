import { ArrowRight } from 'lucide-react'
import { womensFootball } from '../../data/society.js'
import { sourcesById } from '../../data/sources.js'
import Button from '../ui/Button.jsx'
import Citation from '../ui/Citation.jsx'
import Container from '../ui/Container.jsx'
import { CenterCircle } from '../ui/Motifs.jsx'
import MilestoneList from '../ui/MilestoneList.jsx'
import Photo from '../ui/Photo.jsx'
import PullQuote from '../ui/PullQuote.jsx'

/** Dedicated section on women's football and the 1921 FA ban. */
export default function WomensFootballFeature() {
  const { title, intro, background, reasons, impact, person, ending, quote, milestones, sourceIds } =
    womensFootball

  return (
    <section
      id="womens-football"
      aria-labelledby="womens-football-title"
      className="mown-stripes-dark relative isolate scroll-mt-16 overflow-hidden bg-forest py-16 text-cream sm:py-24"
    >
      <CenterCircle className="absolute -top-10 -right-10 -z-10 h-96 w-auto text-cream/10" />
      <Container>
        <p className="text-sm font-semibold uppercase tracking-widest text-gold-light">
          Case study
        </p>
        <h2 id="womens-football-title" className="mt-4 max-w-3xl text-title">
          {title}
        </h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed">{intro}</p>

        <div className="mt-10 max-w-3xl space-y-5 text-lg leading-relaxed">
          <h3 className="text-2xl">Before the ban</h3>
          {background.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-14 grid gap-14 lg:grid-cols-2">
          <PullQuote
            text={quote.text}
            attribution={quote.attribution}
            sources={quote.sourceIds.map((id) => sourcesById[id])}
          />
          <div>
            <h3 className="text-2xl">Why the FA said it acted</h3>
            <ul className="mt-3 list-disc space-y-3 pl-5 text-lg leading-relaxed">
              {reasons.map((reason) => (
                <li key={reason}>{reason}</li>
              ))}
            </ul>
            <h3 className="mt-10 text-2xl">What the ban meant</h3>
            <p className="mt-3 text-lg leading-relaxed">{impact}</p>
          </div>
        </div>

        <div className="mt-14 grid gap-14 lg:grid-cols-2">
          <div>
            <Photo id={person.image} label={person.title} className="mb-6 max-w-md" />
            <h3 className="text-2xl">{person.title}</h3>
            <p className="mt-3 text-lg leading-relaxed">{person.text}</p>
          </div>
          <div>
            <h3 className="text-2xl">{ending.title}</h3>
            {ending.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-3 text-lg leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <h3 className="mt-16 mb-6 text-2xl">Key moments</h3>
        <MilestoneList items={milestones} tone="dark" />

        <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-4">
          <p className="flex flex-wrap gap-x-2">
            {sourceIds.map((id) => (
              <Citation key={id} source={sourcesById[id]} />
            ))}
          </p>
        </div>
        <Button to="/timeline?filter=women" variant="gold" className="mt-8">
          See these events on the timeline <ArrowRight className="size-5" aria-hidden="true" />
        </Button>
      </Container>
    </section>
  )
}
