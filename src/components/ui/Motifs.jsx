// Decorative football motifs. Every one is aria-hidden and takes its color from the
// parent's text color (currentColor), so opacity and tone are set where it is used.

const base = {
  fill: 'none',
  stroke: 'currentColor',
  'aria-hidden': 'true',
  focusable: 'false',
}

/** Line-art football with a solid centre panel. Matches the favicon. */
export function FootballMark({ className = '', strokeWidth = 1.6 }) {
  return (
    <svg viewBox="0 0 32 32" {...base} strokeWidth={strokeWidth} strokeLinejoin="round" strokeLinecap="round" className={className}>
      <circle cx="16" cy="16" r="14" />
      <path d="M16 11l4.76 3.45-1.82 5.6h-5.88l-1.82-5.6z" fill="currentColor" />
      <path d="M16 11V2M20.76 14.45l8.55-2.78M18.94 20.05l5.29 7.28M13.06 20.05l-5.29 7.28M11.24 14.45l-8.55-2.78" />
    </svg>
  )
}

/** Centre circle on the halfway line. */
export function CenterCircle({ className = '', strokeWidth = 3, halfwayLine = true }) {
  return (
    <svg viewBox="0 0 120 120" {...base} strokeWidth={strokeWidth} className={className}>
      {halfwayLine && <path d="M60 0v120" />}
      <circle cx="60" cy="60" r="38" />
      <circle cx="60" cy="60" r="4" fill="currentColor" />
    </svg>
  )
}

/** Quarter circle drawn in the corner of a box, like a corner-flag arc. Sits in the top-right. */
export function CornerArc({ className = '', strokeWidth = 3 }) {
  return (
    <svg viewBox="0 0 100 100" {...base} strokeWidth={strokeWidth} className={className}>
      <path d="M38 0A62 62 0 0 0 100 62" />
      <path d="M100 0v100M0 0h100" opacity="0.5" />
    </svg>
  )
}

/** Penalty area seen from above: goal line at the top, the "D" at the bottom. */
export function PenaltyArea({ className = '', strokeWidth = 3 }) {
  return (
    <svg viewBox="0 0 300 200" {...base} strokeWidth={strokeWidth} className={className}>
      <path d="M20 10h260v140H20zM90 10v45h120V10" />
      <path d="M118.4 150A55 55 0 0 0 181.6 150" />
      <circle cx="150" cy="105" r="4" fill="currentColor" />
    </svg>
  )
}

/** Concentric stand tiers, like the bowl of a stadium seen from the pitch. */
export function StadiumTiers({ className = '', strokeWidth = 2 }) {
  return (
    <svg viewBox="0 0 1200 260" preserveAspectRatio="none" {...base} strokeWidth={strokeWidth} className={className}>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path key={i} d={`M-40 ${260 - i * 6}C260 ${-20 + i * 34} 940 ${-20 + i * 34} 1240 ${260 - i * 6}`} opacity={1 - i * 0.12} />
      ))}
    </svg>
  )
}

/** A short divider: a line with the halfway-line circle resting on it. */
export function PitchDivider({ className = '' }) {
  return (
    <svg viewBox="0 0 400 24" preserveAspectRatio="xMidYMax meet" {...base} strokeWidth="2" className={className}>
      <path d="M0 23h400" />
      <path d="M176 23a24 24 0 0 1 48 0" />
      <circle cx="200" cy="23" r="3" fill="currentColor" />
    </svg>
  )
}

/** Camera-viewfinder corner brackets around its children (television and VAR). */
export function Viewfinder({ className = '', children }) {
  const corner = 'absolute size-5 border-current'
  return (
    <div className={`relative p-2 ${className}`}>
      <span aria-hidden="true" className={`${corner} top-0 left-0 border-t-2 border-l-2`} />
      <span aria-hidden="true" className={`${corner} top-0 right-0 border-t-2 border-r-2`} />
      <span aria-hidden="true" className={`${corner} bottom-0 left-0 border-b-2 border-l-2`} />
      <span aria-hidden="true" className={`${corner} right-0 bottom-0 border-r-2 border-b-2`} />
      {children}
    </div>
  )
}

/** Goal line with posts, a ball over the line and a sensor ring. */
export function GoalLineTech({ className = '' }) {
  return (
    <svg viewBox="0 0 200 90" {...base} strokeWidth="2.5" strokeLinecap="round" className={className}>
      <path d="M20 70h160" />
      <path d="M50 70V28M150 70V28M50 28h100" />
      <path d="M58 36h84M58 46h84M58 56h84M70 28v42M90 28v42M110 28v42M130 28v42" opacity="0.35" strokeWidth="1.2" />
      <circle cx="100" cy="62" r="9" />
      <circle cx="100" cy="62" r="17" strokeDasharray="3 5" />
      <path d="M100 62l-3-3.5h6z" fill="currentColor" strokeWidth="1" />
    </svg>
  )
}

/** Tactics-board sketch: O and X markers joined by dashed passing lines. */
export function TacticsDiagram({ className = '' }) {
  return (
    <svg viewBox="0 0 200 110" {...base} strokeWidth="2.5" strokeLinecap="round" className={className}>
      <path d="M8 8h184v94H8zM100 8v94" opacity="0.35" strokeWidth="1.5" />
      <circle cx="100" cy="55" r="16" opacity="0.35" strokeWidth="1.5" />
      <circle cx="38" cy="38" r="6" />
      <circle cx="70" cy="74" r="6" />
      <circle cx="116" cy="40" r="6" />
      <path d="M132 66l10 10M142 66l-10 10M158 30l10 10M168 30l-10 10" />
      <path d="M44 41l20 28M76 71l34-27" strokeDasharray="4 5" />
      <path d="M122 38l26-6" strokeDasharray="4 5" />
      <path d="M143 29l6 3-4 5" />
    </svg>
  )
}

/** Broadcast signal: a dot with three arcs. */
export function SignalArcs({ className = '' }) {
  return (
    <svg viewBox="0 0 120 90" {...base} strokeWidth="3" strokeLinecap="round" className={className}>
      <circle cx="60" cy="70" r="5" fill="currentColor" />
      <path d="M40 54a28 28 0 0 1 40 0M26 40a48 48 0 0 1 68 0M12 26a68 68 0 0 1 96 0" />
    </svg>
  )
}
