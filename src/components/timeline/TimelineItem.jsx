import { Users } from 'lucide-react'
import { sourcesById } from '../../data/sources.js'
import Citation from '../ui/Citation.jsx'
import { CornerArc } from '../ui/Motifs.jsx'
import Photo from '../ui/Photo.jsx'

/** One milestone: date on the left, card on the right, joined by a vertical rail. */
export default function TimelineItem({ event }) {
  const isWomen = event.theme === 'women'

  return (
    <li id={event.id} className="grid scroll-mt-24 gap-1 md:grid-cols-[13rem_1fr] md:gap-8">
      <p className="font-display text-2xl text-forest md:pt-5 md:text-right">
        {event.dateLabel}
      </p>

      <div className="relative border-l-2 border-navy/30 pb-10 pl-6 md:pl-8">
        {/* Centre-spot marker on the halfway-line rail. */}
        <span
          className={`absolute top-2 -left-[11px] grid size-5 place-items-center rounded-full border-2 bg-cream md:top-6 ${
            isWomen ? 'border-bronze' : 'border-forest'
          }`}
          aria-hidden="true"
        >
          <span className={`size-1.5 rounded-full ${isWomen ? 'bg-bronze' : 'bg-forest'}`} />
        </span>
        <article
          className={`relative isolate overflow-hidden border-t-4 bg-parchment p-5 md:p-6 ${
            isWomen ? 'border-bronze' : 'border-forest'
          }`}
        >
          <CornerArc className="absolute top-0 right-0 -z-10 size-16 text-navy/15" />
          {isWomen && (
            <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-bronze">
              <Users className="size-4" aria-hidden="true" />
              Women&rsquo;s football
            </p>
          )}
          <div className={event.image ? 'lg:grid lg:grid-cols-[minmax(0,1fr)_16rem] lg:items-start lg:gap-6' : ''}>
            <div>
              <h3 className="text-2xl leading-tight">{event.title}</h3>
              <p className="mt-3 leading-relaxed">{event.summary}</p>
              <p className="mt-4 flex flex-wrap gap-x-2">
                {event.sourceIds.map((id) => (
                  <Citation key={id} source={sourcesById[id]} />
                ))}
              </p>
            </div>
            {event.image && <Photo id={event.image} className="mt-5 max-w-sm lg:mt-0" />}
          </div>
        </article>
      </div>
    </li>
  )
}
