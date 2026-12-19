import { FootballMark } from '../ui/Motifs.jsx'

/**
 * Match-style progress: one segment per question along a pitch strip, with a ball
 * marking the question in play. The text "Question n of N" carries the meaning, so
 * this strip is decorative. `results` holds true/false for each answered question.
 */
export default function MatchProgress({ total, current, results }) {
  return (
    <div aria-hidden="true" className="mt-4">
      <div className="flex gap-1.5">
        {Array.from({ length: total }, (_, i) => {
          const done = i < results.length
          const isCurrent = i === current - 1
          let style = 'bg-parchment'
          if (done) style = results[i] ? 'bg-forest' : 'bg-brick'
          else if (isCurrent) style = 'bg-gold'
          return (
            <div key={i} className={`relative h-3 flex-1 ${style} ${isCurrent ? 'ring-2 ring-navy ring-offset-2 ring-offset-cream' : ''}`}>
              {isCurrent && (
                <FootballMark className="absolute -top-3.5 left-1/2 size-6 -translate-x-1/2 bg-cream text-navy rounded-full" />
              )}
            </div>
          )
        })}
      </div>
      <div className="mt-2 flex justify-between text-[0.7rem] font-semibold uppercase tracking-widest text-slate">
        <span>Kick-off</span>
        <span>Full time</span>
      </div>
    </div>
  )
}
