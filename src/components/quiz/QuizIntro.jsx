import { ArrowRight, BookOpen, ListChecks, Shuffle } from 'lucide-react'
import Button from '../ui/Button.jsx'
import Scoreboard from './Scoreboard.jsx'

export default function QuizIntro({ length, bank, onStart }) {
  const points = [
    { Icon: ListChecks, text: `${length} multiple-choice questions on the history in this site.` },
    { Icon: BookOpen, text: 'After each answer you see an explanation and its source.' },
    { Icon: Shuffle, text: `The questions are chosen at random from a set of ${bank}, so every attempt is different.` },
  ]

  return (
    <section aria-labelledby="quiz-intro-title">
      <Scoreboard
        cells={[
          { label: 'Questions per match', value: length },
          { label: 'In the squad', value: bank },
        ]}
      />
      <h2 id="quiz-intro-title" className="mt-10 text-title">
        How much do you know?
      </h2>
      <ul className="mt-8 space-y-4">
        {points.map(({ Icon, text }) => (
          <li key={text} className="flex items-center gap-4 text-lg">
            <Icon className="size-6 shrink-0 text-forest" aria-hidden="true" />
            {text}
          </li>
        ))}
      </ul>
      <Button onClick={onStart} className="mt-10">
        Start the quiz <ArrowRight className="size-5" aria-hidden="true" />
      </Button>
    </section>
  )
}
