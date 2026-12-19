import QuestionCard from '../components/quiz/QuestionCard.jsx'
import QuizIntro from '../components/quiz/QuizIntro.jsx'
import QuizResult from '../components/quiz/QuizResult.jsx'
import Container from '../components/ui/Container.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import { QUIZ_LENGTH, quizQuestions } from '../data/quiz.js'
import useQuiz from '../hooks/useQuiz.js'
import usePageTitle from '../hooks/usePageTitle.js'

export default function Quiz() {
  usePageTitle('Quiz')
  const quiz = useQuiz(quizQuestions)

  return (
    <>
      <PageHeader
        kicker="Section 6"
        motif="scoreboard"
        title="Quiz"
        intro="Test what you have learned about the history of football."
      />

      <div className="mown-stripes-light">
      <Container className="py-12 sm:py-16">
        <div className="mx-auto max-w-3xl">
          {quiz.phase === 'intro' && (
            <QuizIntro
              length={QUIZ_LENGTH}
              bank={quizQuestions.length}
              onStart={quiz.start}
            />
          )}

          {quiz.phase === 'playing' && (
            <QuestionCard
              key={quiz.question.id}
              question={quiz.question}
              number={quiz.number}
              total={quiz.total}
              results={quiz.answers.map((a) => a.correct)}
              selected={quiz.selected}
              isLast={quiz.isLast}
              onAnswer={quiz.answer}
              onNext={quiz.next}
            />
          )}

          {quiz.phase === 'done' && (
            <QuizResult
              score={quiz.score}
              total={quiz.total}
              answers={quiz.answers}
              onRestart={quiz.start}
            />
          )}
        </div>
      </Container>
      </div>
    </>
  )
}
