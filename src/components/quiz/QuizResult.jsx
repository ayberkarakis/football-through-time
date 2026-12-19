import { Check, RotateCcw, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { navItems } from '../../data/navigation.js'
import Button from '../ui/Button.jsx'
import { CenterCircle } from '../ui/Motifs.jsx'
import Scoreboard from './Scoreboard.jsx'

const sectionPages = Object.fromEntries(
  navItems.map((item) => [item.to.slice(1), item]),
)

function verdict(score, total) {
  const ratio = score / total
  if (ratio === 1) return 'A perfect score'
  if (ratio >= 0.75) return 'Excellent'
  if (ratio >= 0.5) return 'Well played'
  if (ratio >= 0.25) return 'A good start'
  return 'Time to explore'
}

/** Full-time scoreboard, pages worth revisiting, and a review of missed questions. */
export default function QuizResult({ score, total, answers, onRestart }) {
  const headingRef = useRef(null)
  useEffect(() => headingRef.current?.focus(), [])

  const missed = answers.filter((a) => !a.correct)
  const revisit = [...new Set(missed.map((a) => a.question.section))]

  return (
    <section aria-labelledby="result-title">
      {/* The scoreboard. */}
      <div className="mown-stripes-dark relative isolate overflow-hidden border-2 border-gold bg-navy px-6 py-10 text-center text-cream shadow-[inset_0_-6px_0_0_rgb(194_161_77/0.35)] sm:py-14">
        <CenterCircle halfwayLine={false} className="absolute top-1/2 left-1/2 -z-10 h-[150%] w-auto -translate-x-1/2 -translate-y-1/2 text-gold/15" />
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gold-light">
          Full time
        </p>
        <h2
          id="result-title"
          ref={headingRef}
          tabIndex={-1}
          className="mt-3 font-display text-[clamp(4rem,2rem+10vw,8rem)] leading-none text-gold tabular-nums outline-none"
        >
          {score} / {total}
        </h2>
        <p className="mt-4 text-sm font-semibold uppercase tracking-widest">
          {verdict(score, total)}
        </p>
      </div>

      <Scoreboard
        className="mt-3"
        cells={[
          { label: 'Correct', value: score },
          { label: 'Missed', value: missed.length },
          { label: 'Questions', value: total },
        ]}
      />

      <p className="mt-6 text-lg">
        {missed.length === 0
          ? 'You answered every question correctly.'
          : `You missed ${missed.length} ${missed.length === 1 ? 'question' : 'questions'}.`}
      </p>

      {/* Match events: one marker per question, in the order they were played. */}
      <ol aria-label="Your answers, in order" className="mt-4 flex flex-wrap gap-3">
        {answers.map(({ question, correct }, index) => (
          <li
            key={question.id}
            className={`flex items-center gap-2 border-2 px-3 py-1.5 text-sm font-semibold ${
              correct ? 'border-forest bg-forest text-cream' : 'border-brick bg-brick/10 text-brick'
            }`}
          >
            {correct ? <Check className="size-4" aria-hidden="true" /> : <X className="size-4" aria-hidden="true" />}
            <span>Question {index + 1}</span>
            <span className="sr-only">{correct ? ': correct' : ': missed'}</span>
          </li>
        ))}
      </ol>

      {revisit.length > 0 && (
        <div className="mt-10">
          <h3 className="text-2xl">Pages to revisit</h3>
          <ul className="mt-4 flex flex-wrap gap-3">
            {revisit.map((section) => (
              <li key={section}>
                <Button to={sectionPages[section].to} variant="outline">
                  {sectionPages[section].label}
                </Button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {missed.length > 0 && (
        <div className="mt-12">
          <h3 className="text-2xl">Questions you missed</h3>
          <ul className="mt-4 border-b border-navy/30">
            {missed.map(({ question }) => {
              const correct = question.options.find((o) => o.isCorrect)
              return (
                <li key={question.id} className="border-t border-navy/30 py-5">
                  <p className="font-semibold">{question.question}</p>
                  <p className="mt-2">
                    <span className="font-semibold text-forest">Answer:</span> {correct.text}
                  </p>
                  <p className="mt-1 leading-relaxed">{question.explanation}</p>
                  <Link
                    to={sectionPages[question.section].to}
                    className="mt-2 inline-block text-sm font-semibold underline underline-offset-4"
                  >
                    Read more: {sectionPages[question.section].label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      )}

      <Button onClick={onRestart} className="mt-10">
        <RotateCcw className="size-5" aria-hidden="true" /> Play again
      </Button>
    </section>
  )
}
