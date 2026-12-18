import Container from '../components/ui/Container.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import usePageTitle from '../hooks/usePageTitle.js'

export default function Timeline() {
  usePageTitle('Timeline')

  return (
    <>
      <PageHeader kicker="Section 2" title="Timeline" intro="The milestones that shaped the game, from ancient ball games to the modern era." />
      <Container className="py-16">
        <p className="text-slate">Content for this page is coming in step 6.</p>
      </Container>
    </>
  )
}
