/**
 * Compact year-and-text list. `items` is a list of { year, text }.
 * Use tone="dark" on navy or green backgrounds.
 */
export default function MilestoneList({ items, tone = 'light' }) {
  const yearColor = tone === 'dark' ? 'text-gold-light' : 'text-bronze'
  const rule = tone === 'dark' ? 'border-cream/30' : 'border-navy/30'

  return (
    <ol className={`border-b ${rule}`}>
      {items.map(({ year, text }) => (
        <li
          key={`${year}-${text}`}
          className={`grid grid-cols-[5rem_1fr] items-baseline gap-x-4 border-t py-4 sm:grid-cols-[6.5rem_1fr] ${rule}`}
        >
          <span className={`font-display text-2xl ${yearColor}`}>{year}</span>
          <span className="leading-relaxed">{text}</span>
        </li>
      ))}
    </ol>
  )
}
