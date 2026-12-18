// Renders an APA reference string: *text* becomes italics and URLs become links.

const URL_PATTERN = /(https?:\/\/\S+)/g

function withLinks(text, keyPrefix) {
  return text.split(URL_PATTERN).map((part, index) =>
    part.startsWith('http') ? (
      <a
        key={`${keyPrefix}-${index}`}
        href={part}
        target="_blank"
        rel="noopener noreferrer"
        className="underline decoration-gold decoration-2 underline-offset-4 [overflow-wrap:anywhere] hover:decoration-current"
      >
        {part}
      </a>
    ) : (
      part
    ),
  )
}

export default function ApaReference({ apa }) {
  // Odd-numbered pieces between asterisks are italic.
  return apa.split('*').map((piece, index) =>
    index % 2 === 1 ? (
      <em key={index}>{withLinks(piece, index)}</em>
    ) : (
      <span key={index}>{withLinks(piece, index)}</span>
    ),
  )
}
