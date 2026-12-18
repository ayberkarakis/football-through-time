import Container from '../components/ui/Container.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import usePageTitle from '../hooks/usePageTitle.js'

export default function Society() {
  usePageTitle('Society')

  return (
    <>
      <PageHeader kicker="Section 4" title="Society" intro="National identity, politics, class, gender and globalization." />
      <Container className="py-16">
        <p className="text-slate">Content for this page is coming in step 8.</p>
      </Container>
    </>
  )
}
