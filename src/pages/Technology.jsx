import TopicSection from '../components/technology/TopicSection.jsx'
import Button from '../components/ui/Button.jsx'
import Container from '../components/ui/Container.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import { technologyTopics } from '../data/technology.js'
import usePageTitle from '../hooks/usePageTitle.js'

export default function Technology() {
  usePageTitle('Technology')

  return (
    <>
      <PageHeader
        kicker="Section 5"
        motif="technology"
        title="Technology and Modern Football"
        intro="Television, video replays and data have changed how football is watched, refereed and played."
      />

      <Container className="space-y-16 py-12 sm:py-16">
        {technologyTopics.map((topic) => (
          <TopicSection key={topic.id} topic={topic} />
        ))}
      </Container>

      <section className="net-texture bg-navy py-16 text-cream sm:py-20">
        <Container className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-gold">
              Think about it
            </p>
            <h2 className="mt-3 max-w-2xl text-title">
              Does technology make football fairer, or just different?
            </h2>
          </div>
          <Button to="/quiz" variant="gold" className="shrink-0">
            Test your knowledge
          </Button>
        </Container>
      </section>
    </>
  )
}
