import Container from '../ui/Container.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

const questions = [
  'How did scattered ball games become one codified sport?',
  'Who was included in the game, and who was shut out?',
  'How have technology and money changed what football is?',
]

export default function AboutProject() {
  return (
    <section className="py-16 sm:py-24">
      <Container className="grid gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading title="About this project" />
          <p className="mt-6 text-lg leading-relaxed">
            Football Through Time is a student research project. It follows the
            game from early ball games to the modern world game, and every
            historical claim links to a source on the Sources page.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-bronze">
            Three questions guide the research
          </h2>
          <ol className="mt-6 space-y-6">
            {questions.map((question, index) => (
              <li key={question} className="flex gap-5">
                <span
                  className="grid size-12 shrink-0 place-items-center rounded-full border-2 border-forest font-display text-2xl leading-none text-forest"
                  aria-hidden="true"
                >
                  {index + 1}
                </span>
                <p className="text-lg leading-snug">{question}</p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  )
}
