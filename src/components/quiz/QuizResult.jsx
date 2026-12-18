import { RotateCcw } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { navItems } from '../../data/navigation.js'
import Button from '../ui/Button.jsx'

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

/** Final score, pages worth revisiting, and a review of missed questions. */
export default function QuizResult({ score, total, answers, onRestart }) {
  const headingRef = useRef(null)
  useEffect(() => headingRef.current?.focus(), [])

  const missed = answers.filter((a) => !a.correct)
  const revisit = [...new Set(missed.map((a) => a.question.section))]

  return (
    <section aria-labelledby="result-title">
      <p className="text-sm font-semibold uppercase tracking-widest text-bronze">
        {verdict(score, total)}
      </p>
      <h2
        id="result-title"
        ref={headingRef}
        tabIndex={-1}
        className="mt-2 text-hero outline-none"
      >
        {score} / {total}
      </h2>
      <p className="mt-4 text-lg">
        {missed.length === 0
          ? 'You answered every question correctly.'
          : `You missed ${missed.length} ${missed.length === 1 ? 'question' : 'questions'}.`}
      </p>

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
