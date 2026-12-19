import { Link, useLocation } from 'react-router'
import ApaReference from '../components/sources/ApaReference.jsx'
import Container from '../components/ui/Container.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import { imageCredits } from '../data/imageCredits.js'
import { researchNotes } from '../data/researchNotes.js'
import { sourceUsage } from '../data/sourceUsage.js'
import { sources } from '../data/sources.js'
import usePageTitle from '../hooks/usePageTitle.js'

// APA lists references alphabetically, ignoring asterisks (italics) and a leading "The".
const sortKey = (source) => source.apa.replace(/\*/g, '').replace(/^the /i, '').toLowerCase()
const references = [...sources].sort((a, b) => sortKey(a).localeCompare(sortKey(b)))

const credits = [
  {
    name: 'Typefaces',
    text: 'Gloock and Libre Franklin, used under the SIL Open Font License through Fontsource.',
  },
  {
    name: 'Icons',
    text: 'Lucide icons, used under the ISC licence.',
  },
  {
    name: 'Illustrations',
    text: 'The pitch drawings are original graphics made for this project.',
  },
]

function formatImageCredit(credit) {
  return `${credit.creator} (${credit.year}). ${credit.title}. ${credit.source}. ${credit.url} (${credit.licence})`
}

export default function Sources() {
  usePageTitle('Sources')
  const { hash } = useLocation()
  const targetId = hash.slice(1)

  return (
    <>
      <PageHeader
        kicker="References"
        motif="corner"
        title="Sources"
        intro="Every historical claim on this site links to the references below. They follow APA 7th edition style and are listed alphabetically."
      />

      <Container className="space-y-20 py-12 sm:py-16">
        <section>
          <SectionHeading
            title="References"
            intro={`${references.length} sources: books, a court judgment and web pages.`}
          />
          <ul className="mt-10 border-b border-navy/30">
            {references.map((source) => {
              const used = sourceUsage[source.id] ?? []
              return (
                <li
                  key={source.id}
                  id={source.id}
                  className={`scroll-mt-24 border-t border-navy/30 px-3 py-5 transition-colors ${
                    targetId === source.id ? 'bg-gold/25' : ''
                  }`}
                >
                  <p className="pl-8 leading-relaxed -indent-8">
                    <ApaReference apa={source.apa} />
                  </p>
                  {used.length > 0 && (
                    <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 pl-8 text-sm text-slate">
                      <span className="font-semibold uppercase tracking-wider">Used in</span>
                      {used.map(({ label, to }) => (
                        <Link
                          key={to}
                          to={to}
                          className="underline underline-offset-4 hover:text-navy"
                        >
                          {label}
                        </Link>
                      ))}
                    </p>
                  )}
                </li>
              )
            })}
          </ul>
        </section>

        <section>
          <SectionHeading
            title="Where sources disagree"
            intro="History is rarely settled. These are the points where the evidence is contested, and how this site handles them."
          />
          <dl className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
            {researchNotes.map(({ topic, note }) => (
              <div key={topic} className="border-l-4 border-gold pl-5">
                <dt className="font-display text-xl">{topic}</dt>
                <dd className="mt-2 leading-relaxed">{note}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <SectionHeading title="Credits and licences" />
          <dl className="mt-10 space-y-6">
            {credits.map(({ name, text }) => (
              <div key={name} className="grid gap-1 sm:grid-cols-[10rem_1fr] sm:gap-8">
                <dt className="font-semibold uppercase tracking-wider text-bronze">{name}</dt>
                <dd className="leading-relaxed">{text}</dd>
              </div>
            ))}
          </dl>

          <h3 className="mt-12 text-2xl">Image credits</h3>
          {imageCredits.length === 0 ? (
            <p className="mt-3 leading-relaxed">
              This site does not yet use historical photographs. Each image added
              later will be listed here with its creator, source and licence.
            </p>
          ) : (
            <ul className="mt-4 space-y-3">
              {imageCredits.map((credit) => (
                <li key={credit.id} className="pl-8 leading-relaxed -indent-8 [overflow-wrap:anywhere]">
                  {formatImageCredit(credit)}
                </li>
              ))}
            </ul>
          )}
        </section>
      </Container>
    </>
  )
}
