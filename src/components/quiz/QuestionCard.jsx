import { ArrowRight, Check, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { navItems } from '../../data/navigation.js'
import { sourcesById } from '../../data/sources.js'
import Button from '../ui/Button.jsx'
import Citation from '../ui/Citation.jsx'
import MatchProgress from './MatchProgress.jsx'
import Scoreboard from './Scoreboard.jsx'

const letters = ['A', 'B', 'C', 'D']
const sectionPages = Object.fromEntries(
  navItems.map((item) => [item.to.slice(1), item]),
)

/** One question with four options, instant feedback and an explanation. */
export default function QuestionCard({ question, number, total, results, selected, isLast, onAnswer, onNext }) {
  const headingRef = useRef(null)
  const nextRef = useRef(null)
  const answered = selected !== null
  const page = sectionPages[question.section]

  // Move focus to the new question, and to "Next" once the answer is shown.
  useEffect(() => headingRef.current?.focus(), [])
  useEffect(() => {
    if (answered) nextRef.current?.focus()
  }, [answered])

  return (
    <section aria-labelledby="question-text">
      <div className="mb-8">
        <Scoreboard
          cells={[
            { label: 'Question', value: `${number}/${total}` },
            { label: 'Correct', value: results.filter(Boolean).length },
            { label: 'Missed', value: results.filter((r) => !r).length },
          ]}
        />
        <div className="mt-4 flex items-baseline justify-between text-sm font-semibold uppercase tracking-widest">
          <span>
            Question {number} of {total}
          </span>
          <span className="text-bronze">{page?.label}</span>
        </div>
        <MatchProgress total={total} current={number} results={results} />
      </div>

      <h2
        id="question-text"
        ref={headingRef}
        tabIndex={-1}
        className="text-title outline-none"
      >
        {question.question}
      </h2>

      <ul className="mt-8 space-y-3">
        {question.options.map((option, index) => {
          const isSelected = selected === index
          let style = 'border-navy/40 hover:border-navy hover:bg-parchment'
          if (answered && option.isCorrect) style = 'border-forest bg-forest text-cream'
          else if (answered && isSelected) style = 'border-brick bg-brick/10 text-brick'
          else if (answered) style = 'border-navy/20 text-slate'

          return (
            <li key={option.text}>
              <button
                type="button"
                disabled={answered}
                onClick={() => onAnswer(index)}
                className={`flex min-h-14 w-full items-center gap-4 border-2 px-4 py-3 text-left text-lg transition-colors disabled:cursor-default ${style}`}
              >
                <span className="grid size-8 shrink-0 place-items-center rounded-full border border-current text-sm font-semibold">
                  {letters[index]}
                </span>
                <span className="flex-1">{option.text}</span>
                {answered && option.isCorrect && (
                  <>
                    <Check className="size-6 shrink-0" aria-hidden="true" />
                    <span className="sr-only">Correct answer</span>
                  </>
                )}
                {answered && isSelected && !option.isCorrect && (
                  <>
                    <X className="size-6 shrink-0" aria-hidden="true" />
                    <span className="sr-only">Your answer, incorrect</span>
                  </>
                )}
              </button>
            </li>
          )
        })}
      </ul>

      <div aria-live="polite">
        {answered && (
          <div className="mt-8 border-l-8 border-gold bg-parchment p-6">
            <p className="font-display text-2xl">
              {question.options[selected].isCorrect ? 'Correct' : 'Not quite'}
            </p>
            <p className="mt-2 text-lg leading-relaxed">{question.explanation}</p>
            <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1">
              {question.sourceIds.map((id) => (
                <Citation key={id} source={sourcesById[id]} />
              ))}
              {page && (
                <Link
                  to={page.to}
                  className="ml-2 text-sm font-semibold underline underline-offset-4"
                >
                  Read more: {page.label}
                </Link>
              )}
            </p>
          </div>
        )}
      </div>

      {answered && (
        <Button ref={nextRef} onClick={onNext} className="mt-8">
          {isLast ? 'See results' : 'Next question'}
          <ArrowRight className="size-5" aria-hidden="true" />
        </Button>
      )}
    </section>
  )
}
