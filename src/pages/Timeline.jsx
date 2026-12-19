import { useSearchParams } from 'react-router'
import FilterBar from '../components/timeline/FilterBar.jsx'
import TimelineItem from '../components/timeline/TimelineItem.jsx'
import Container from '../components/ui/Container.jsx'
import { CenterCircle } from '../components/ui/Motifs.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import { eras, timeline } from '../data/timeline.js'
import usePageTitle from '../hooks/usePageTitle.js'

const filters = [
  { id: 'all', label: 'All' },
  ...eras.map(({ id, label }) => ({ id, label })),
  { id: 'women', label: "Women's football" },
]

function matchesFilter(event, filter) {
  if (filter === 'all') return true
  if (filter === 'women') return event.theme === 'women'
  return event.era === filter
}

export default function Timeline() {
  usePageTitle('Timeline')
  // The active filter lives in the URL (?filter=women), so a link can open a filtered view.
  const [searchParams, setSearchParams] = useSearchParams()
  const requested = searchParams.get('filter')
  const filter = filters.some((f) => f.id === requested) ? requested : 'all'
  const setFilter = (id) => setSearchParams(id === 'all' ? {} : { filter: id }, { replace: true })

  const visible = timeline.filter((event) => matchesFilter(event, filter))

  return (
    <>
      <PageHeader
        kicker="Section 2"
        motif="center"
        title="Timeline"
        intro="From ancient ball games to video replays: twenty milestones in the history of football. Filter by era, or follow the story of women's football."
      />

      <div className="mown-stripes-light">
      <Container className="py-12 sm:py-16">
        <FilterBar
          label="Filter milestones"
          options={filters}
          value={filter}
          onChange={setFilter}
        />
        <p className="mt-4 text-sm text-slate" aria-live="polite">
          Showing {visible.length} of {timeline.length} milestones
        </p>

        <div className="mt-10 space-y-14">
          {eras.map((era) => {
            const events = visible.filter((event) => event.era === era.id)
            if (events.length === 0) return null
            return (
              <section key={era.id} aria-labelledby={`era-${era.id}`}>
                <header className="mb-8 flex items-center gap-4 border-t-6 border-double border-navy pt-4 md:ml-[15rem]">
                  <CenterCircle className="hidden size-14 shrink-0 text-forest/70 sm:block" />
                  <div>
                    <h2 id={`era-${era.id}`} className="text-title">
                      {era.label}
                    </h2>
                    <p className="mt-1 text-sm font-semibold uppercase tracking-widest text-bronze">
                      {era.range}
                    </p>
                  </div>
                </header>
                <ol>
                  {events.map((event) => (
                    <TimelineItem key={event.id} event={event} />
                  ))}
                </ol>
              </section>
            )
          })}
        </div>
      </Container>
      </div>
    </>
  )
}
