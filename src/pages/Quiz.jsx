import Container from '../components/ui/Container.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import usePageTitle from '../hooks/usePageTitle.js'

export default function Quiz() {
  usePageTitle('Quiz')

  return (
    <>
      <PageHeader kicker="Section 6" title="Quiz" intro="Test what you have learned." />
      <Container className="py-16">
        <p className="text-slate">Content for this page is coming in step 9.</p>
      </Container>
    </>
  )
}
