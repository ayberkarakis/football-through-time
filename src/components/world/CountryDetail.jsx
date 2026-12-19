import { CircleDot } from 'lucide-react'
import { sourcesById } from '../../data/sources.js'
import Citation from '../ui/Citation.jsx'
import { PenaltyArea } from '../ui/Motifs.jsx'
import Photo from '../ui/Photo.jsx'

/** The full story for one country. */
export default function CountryDetail({ country }) {
  return (
    <section
      id="country-detail"
      aria-labelledby="country-name"
      className="relative isolate grid gap-8 overflow-hidden border-t-6 border-double border-navy bg-parchment p-6 sm:p-10 lg:grid-cols-[16rem_1fr] lg:gap-12"
    >
      <PenaltyArea className="absolute -top-4 -right-10 -z-10 w-80 text-navy/[.07]" />
      <div>
        <p className="font-display text-6xl leading-none text-forest sm:text-7xl">
          {country.keyYear}
        </p>
        <p className="mt-3 text-sm font-semibold uppercase tracking-widest text-bronze">
          {country.keyYearNote}
        </p>
        <p className="mt-6 text-sm uppercase tracking-wider text-slate">
          {country.region}
        </p>
        <Photo id={country.image} label={country.name} className="mt-6 max-w-sm lg:max-w-none" />
      </div>

      <div>
        <p className="text-sm font-semibold uppercase tracking-widest text-bronze">
          {country.headline}
        </p>
        <h2 id="country-name" className="mt-2 text-title">
          {country.name}
        </h2>

        <h3 className="mt-8 font-sans text-sm font-semibold uppercase tracking-widest">
          How the game arrived
        </h3>
        <p className="mt-2 text-lg leading-relaxed">{country.arrival}</p>

        <h3 className="mt-8 font-sans text-sm font-semibold uppercase tracking-widest">
          What happened next
        </h3>
        <p className="mt-2 text-lg leading-relaxed">{country.summary}</p>

        <h3 className="mt-8 font-sans text-sm font-semibold uppercase tracking-widest">
          What made it distinctive
        </h3>
        <p className="mt-2 text-lg leading-relaxed">{country.culture}</p>

        <ul className="mt-8 space-y-3 border-t border-navy/30 pt-6">
          {country.highlights.map((highlight) => (
            <li key={highlight} className="flex gap-3">
              <CircleDot className="mt-1 size-4 shrink-0 text-forest" aria-hidden="true" />
              {highlight}
            </li>
          ))}
        </ul>

        <p className="mt-6 flex flex-wrap gap-x-2">
          {country.sourceIds.map((id) => (
            <Citation key={id} source={sourcesById[id]} />
          ))}
        </p>
      </div>
    </section>
  )
}
