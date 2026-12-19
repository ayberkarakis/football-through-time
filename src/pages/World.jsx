import { useSearchParams } from 'react-router'
import CountryDetail from '../components/world/CountryDetail.jsx'
import CountrySelector from '../components/world/CountrySelector.jsx'
import Citation from '../components/ui/Citation.jsx'
import Container from '../components/ui/Container.jsx'
import { FootballMark } from '../components/ui/Motifs.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import { countries } from '../data/countries.js'
import { sourcesById } from '../data/sources.js'
import usePageTitle from '../hooks/usePageTitle.js'

const patterns = [
  {
    title: "Brought by outsiders",
    text: "In most of these countries the game arrived through British workers, students, teachers, sailors or officials.",
  },
  {
    title: "Made local",
    text: "Local clubs, schools and communities took the game over and gave it their own style, rivalries and meaning.",
  },
  {
    title: "A matter of national pride",
    text: "International tournaments tied football to national identity, from the first World Cup in 1930 onward.",
  },
]

export default function World() {
  usePageTitle('Around the World')

  // The selected country lives in the URL (?country=brazil), so a link can point to one.
  const [searchParams, setSearchParams] = useSearchParams()
  const requested = searchParams.get('country')
  const selected = countries.find((c) => c.id === requested) ?? countries[0]

  function selectCountry(id) {
    setSearchParams({ country: id }, { replace: true })

    // On small screens the detail panel can be below the fold, so bring it into view.
    const panel = document.getElementById('country-detail')
    if (panel && panel.getBoundingClientRect().top > window.innerHeight * 0.6) {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      panel.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
    }
  }

  return (
    <>
      <PageHeader
        kicker="Section 3"
        motif="box"
        title="Around the World"
        intro="Football spread from Britain and other early centres to every continent. Choose a country to see how the game arrived and what it became."
      />

      <Container className="py-12 sm:py-16">
        <CountrySelector
          countries={countries}
          selectedId={selected.id}
          onSelect={selectCountry}
        />
        <div className="mt-8">
          <CountryDetail country={selected} />
        </div>
      </Container>

      <section className="pt-4 pb-16 sm:pb-24">
        <Container>
          <SectionHeading title="Patterns across countries" />
          <ul className="mt-10 grid gap-8 md:grid-cols-3">
            {patterns.map(({ title, text }) => (
              <li key={title} className="border-t-4 border-forest pt-4">
                <FootballMark className="mb-3 size-7 text-forest" />
                <h3 className="text-2xl">{title}</h3>
                <p className="mt-3 leading-relaxed">{text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 flex flex-wrap gap-x-2">
            <Citation source={sourcesById.goldblatt2006} />
            <Citation source={sourcesById.giulianotti1999} />
          </p>
        </Container>
      </section>
    </>
  )
}
