/** Grid of country buttons. Exactly one is selected at a time. */
export default function CountrySelector({ countries, selectedId, onSelect }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {countries.map((country) => {
        const active = country.id === selectedId
        return (
          <li key={country.id}>
            <button
              type="button"
              aria-pressed={active}
              aria-controls="country-detail"
              onClick={() => onSelect(country.id)}
              className={`h-full w-full border-2 p-4 text-left transition-colors ${
                active
                  ? 'border-navy bg-navy text-cream'
                  : 'border-navy/40 hover:border-navy hover:bg-parchment'
              }`}
            >
              <span className="block font-display text-xl leading-tight">
                {country.name}
              </span>
              <span
                className={`mt-2 block text-sm font-semibold ${
                  active ? 'text-gold' : 'text-bronze'
                }`}
              >
                {country.keyYear}
              </span>
              <span className="block text-xs uppercase tracking-wider">
                {country.region}
              </span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}
