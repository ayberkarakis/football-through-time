/**
 * Stadium-scoreboard panel: a row of labelled figures on navy with gold numerals.
 * `cells` is a list of { label, value }. The text stays readable by screen readers.
 */
export default function Scoreboard({ cells, className = '' }) {
  return (
    <dl
      className={`mown-stripes-dark grid divide-x divide-gold/40 border-2 border-gold bg-navy text-cream shadow-[inset_0_-4px_0_0_rgb(194_161_77/0.35)] ${className}`}
      style={{ gridTemplateColumns: `repeat(${cells.length}, minmax(0, 1fr))` }}
    >
      {cells.map(({ label, value }) => (
        <div key={label} className="flex flex-col items-center px-2 py-3 text-center sm:px-4">
          <dt className="order-2 mt-1 text-[0.7rem] font-semibold uppercase tracking-widest text-gold-light sm:text-xs">
            {label}
          </dt>
          <dd className="font-display text-3xl tabular-nums text-gold sm:text-4xl">{value}</dd>
        </div>
      ))}
    </dl>
  )
}
