import Container from '../components/ui/Container.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import usePageTitle from '../hooks/usePageTitle.js'

export default function Technology() {
  usePageTitle('Technology')

  return (
    <>
      <PageHeader kicker="Section 5" title="Technology" intro="Television, VAR, digital media and analytics." />
      <Container className="py-16">
        <p className="text-slate">Content for this page is coming in step 8.</p>
      </Container>
    </>
  )
}
