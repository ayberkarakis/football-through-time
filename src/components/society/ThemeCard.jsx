import { CircleDot } from 'lucide-react'
import { sourcesById } from '../../data/sources.js'
import Citation from '../ui/Citation.jsx'
import { CornerArc } from '../ui/Motifs.jsx'
import Photo from '../ui/Photo.jsx'

/** One society theme: number, title, summary, key points and citations. */
export default function ThemeCard({ theme, number }) {
  return (
    <article
      id={theme.id}
      className="relative isolate flex scroll-mt-24 flex-col overflow-hidden border-t-4 border-forest bg-parchment p-6 sm:p-8"
    >
      <CornerArc className="absolute top-0 right-0 -z-10 size-20 text-navy/15" />
      <Photo id={theme.image} label={theme.title} className="mb-6" />
      {/* Squad-number style badge. */}
      <p
        className="grid size-14 place-items-center rounded-full border-2 border-bronze font-display text-2xl text-bronze"
        aria-hidden="true"
      >
        {String(number).padStart(2, '0')}
      </p>
      <h2 className="mt-2 text-3xl leading-tight">{theme.title}</h2>
      <p className="mt-3 text-lg leading-relaxed">{theme.summary}</p>

      <ul className="mt-6 flex-1 space-y-3 border-t border-navy/30 pt-6">
        {theme.points.map((point) => (
          <li key={point} className="flex gap-3 leading-relaxed">
            <CircleDot className="mt-1 size-4 shrink-0 text-forest" aria-hidden="true" />
            {point}
          </li>
        ))}
      </ul>

      <p className="mt-6 flex flex-wrap gap-x-2">
        {theme.sourceIds.map((id) => (
          <Citation key={id} source={sourcesById[id]} />
        ))}
      </p>
    </article>
  )
}
