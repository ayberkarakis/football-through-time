import { ImageIcon } from 'lucide-react'
import { imageCreditsById } from '../../data/imageCredits.js'
import PitchLines from './PitchLines.jsx'

const files = import.meta.glob('../../assets/images/historic/*', {
  eager: true,
  import: 'default',
})

/**
 * Historical image from imageCredits.js, always cropped to the same 4:3 frame.
 * Alt text, caption and credit come from the credit entry, so every image is credited.
 * With no `id` (or an unknown one) it shows a labelled placeholder instead of an image.
 */
export default function Photo({ id, label = 'Photograph', className = '', priority = false }) {
  const credit = id ? imageCreditsById[id] : undefined
  const src = credit ? files[`../../assets/images/historic/${credit.file}`] : undefined

  if (!credit || !src) {
    return (
      <figure className={className}>
        <div
          className="relative isolate flex aspect-[4/3] flex-col items-center justify-center gap-2 overflow-hidden border border-dashed border-navy/40 bg-parchment px-4 text-center text-slate"
          role="img"
          aria-label={`Placeholder: image to be added for ${label}`}
        >
          <PitchLines className="absolute inset-0 -z-10 size-full text-navy/10" />
          <ImageIcon className="size-8" aria-hidden="true" />
          <span className="text-sm font-semibold uppercase tracking-wider">Image to be added</span>
        </div>
        <figcaption className="mt-3 border-l-4 border-gold pl-3 text-sm leading-relaxed">
          {label}: no verified, openly licensed image yet.
        </figcaption>
      </figure>
    )
  }

  const creator = credit.creator.split(' (')[0].split(', in ')[0]
  const licence = credit.licence.split(' (')[0].split(';')[0]

  return (
    <figure className={className}>
      <div className="aspect-[4/3] overflow-hidden border border-navy/20 bg-parchment">
        <img
          src={src}
          alt={credit.alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className="size-full object-cover"
          style={{ objectPosition: credit.position }}
        />
      </div>
      <figcaption className="mt-3 border-l-4 border-gold pl-3 text-sm leading-relaxed">
        {credit.caption}{' '}
        <span className="italic">
          Image: {creator}, {licence}.{' '}
          <a
            href={credit.url}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
          >
            Source<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </span>
      </figcaption>
    </figure>
  )
}
