/** Decorative pitch markings. Inherits its color from the parent's text color. */
export default function PitchLines({ className = '' }) {
  return (
    <svg
      viewBox="0 0 1200 800"
      fill="none"
      stroke="currentColor"
      strokeWidth="5"
      aria-hidden="true"
      className={className}
    >
      <path d="M60 60h1080v680H60zM600 60v680M60 200h165v400H60M1140 200H975v400h165M60 305h60v190H60M1140 305h-60v190h60" />
      <circle cx="600" cy="400" r="95" />
      <path d="M225 325a95 95 0 0 1 0 150M975 325a95 95 0 0 0 0 150" />
      <circle cx="600" cy="400" r="8" fill="currentColor" />
    </svg>
  )
}
