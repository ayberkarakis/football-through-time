import Container from '../components/ui/Container.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import usePageTitle from '../hooks/usePageTitle.js'

export default function World() {
  usePageTitle('Around the World')

  return (
    <>
      <PageHeader kicker="Section 3" title="Around the World" intro="How football took root and changed in different countries." />
      <Container className="py-16">
        <p className="text-slate">Content for this page is coming in step 7.</p>
      </Container>
    </>
  )
}
