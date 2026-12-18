/** Single-choice filter buttons. `options` is a list of { id, label }. */
export default function FilterBar({ label, options, value, onChange }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => {
        const active = option.id === value
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.id)}
            className={`min-h-11 border-2 px-4 text-sm font-semibold transition-colors ${
              active
                ? 'border-navy bg-navy text-cream'
                : 'border-navy/40 hover:border-navy hover:bg-parchment'
            }`}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
