import { ArrowRight } from 'lucide-react'
import { womensFootball } from '../../data/society.js'
import { sourcesById } from '../../data/sources.js'
import Button from '../ui/Button.jsx'
import Container from '../ui/Container.jsx'
import { CenterCircle } from '../ui/Motifs.jsx'
import PullQuote from '../ui/PullQuote.jsx'

/** Feature on women's football and the 1921 ban. */
export default function WomensFeature() {
  const { quote, teaser } = womensFootball

  return (
    <section className="mown-stripes-dark relative isolate overflow-hidden bg-forest py-16 text-cream sm:py-24">
      <CenterCircle className="absolute -bottom-16 -left-10 -z-10 h-80 w-auto text-cream/10" />
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-gold-light">
            Feature
          </p>
          <h2 className="mt-4 text-title">The game women were shut out of</h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed">{teaser}</p>
          <Button to="/society" variant="gold" className="mt-8">
            Read the story <ArrowRight className="size-5" aria-hidden="true" />
          </Button>
        </div>
        <PullQuote
          text={quote.text}
          attribution={quote.attribution}
          sources={quote.sourceIds.map((id) => sourcesById[id])}
        />
      </Container>
    </section>
  )
}
