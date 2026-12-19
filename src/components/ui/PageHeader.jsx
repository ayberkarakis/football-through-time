import Container from './Container.jsx'
import {
  CenterCircle,
  CornerArc,
  FootballMark,
  GoalLineTech,
  PenaltyArea,
  PitchDivider,
  StadiumTiers,
  TacticsDiagram,
} from './Motifs.jsx'

// One football motif per section, drawn large and faint on the right of the banner.
const motifs = {
  center: <CenterCircle className="h-full w-auto" />,
  box: <PenaltyArea className="h-full w-auto" />,
  stands: <StadiumTiers className="h-full w-full" />,
  technology: (
    <div className="flex h-full flex-col justify-between gap-6">
      <GoalLineTech className="h-2/5 w-auto" />
      <TacticsDiagram className="h-2/5 w-auto" />
    </div>
  ),
  scoreboard: <FootballMark className="h-full w-auto" strokeWidth={0.8} />,
  corner: <CornerArc className="h-full w-auto" />,
}

/** Navy banner at the top of each inner page, with a floodlit pitch feel and a section motif. */
export default function PageHeader({ kicker, title, intro, motif = 'center' }) {
  return (
    <section className="relative isolate overflow-hidden bg-navy py-16 text-cream sm:py-24">
      <div aria-hidden="true" className="floodlights mown-stripes-dark absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="absolute top-8 right-4 -z-10 h-[calc(100%-4rem)] max-h-72 text-gold/25 sm:right-10 lg:right-[8%]"
      >
        {motifs[motif]}
      </div>
      <PitchDivider className="absolute inset-x-0 bottom-0 -z-10 mx-auto h-6 w-72 text-gold/60" />

      <Container>
        {kicker && (
          <p className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-gold">
            <FootballMark className="size-5" />
            {kicker}
          </p>
        )}
        <h1 className="max-w-4xl text-hero">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed">{intro}</p>}
      </Container>
    </section>
  )
}
