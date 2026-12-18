import Citation from './Citation.jsx'

/** Large editorial quotation with attribution and source citations. */
export default function PullQuote({ text, attribution, sources = [], className = '' }) {
  return (
    <figure className={className}>
      <blockquote className="border-l-8 border-gold pl-6 font-display text-3xl leading-snug sm:text-4xl">
        <p>&ldquo;{text}&rdquo;</p>
      </blockquote>
      <figcaption className="mt-5 pl-6 text-sm">
        {attribution}{' '}
        {sources.map((source) => (
          <Citation key={source.id} source={source} />
        ))}
      </figcaption>
    </figure>
  )
}
