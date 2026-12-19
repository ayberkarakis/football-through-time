import { ArrowRight } from 'lucide-react'
import { QUIZ_LENGTH, quizQuestions } from '../../data/quiz.js'
import Button from '../ui/Button.jsx'
import Container from '../ui/Container.jsx'

export default function QuizCallout() {
  return (
    <section className="bg-navy py-16 text-cream sm:py-20">
      <Container className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div>
          <h2 className="text-title">How much do you know?</h2>
          <p className="mt-3 max-w-xl text-lg">
            {QUIZ_LENGTH} random questions from a set of {quizQuestions.length} on
            the history in this issue, each with an explanation and a source.
          </p>
        </div>
        <Button to="/quiz" variant="gold" className="shrink-0">
          Take the quiz <ArrowRight className="size-5" aria-hidden="true" />
        </Button>
      </Container>
    </section>
  )
}
