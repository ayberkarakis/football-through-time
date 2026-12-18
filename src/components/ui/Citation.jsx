import { Link } from 'react-router'

/**
 * APA in-text citation that links to the full reference on the Sources page.
 * `source` is an entry with an `id` and an `inText` label, e.g. "Author, 2020".
 */
export default function Citation({ source }) {
  return (
    <Link
      to={`/sources#${source.id}`}
      className="inline-block py-1 text-[0.9em] underline decoration-gold decoration-2 underline-offset-4 hover:decoration-current"
    >
      ({source.inText})
    </Link>
  )
}
