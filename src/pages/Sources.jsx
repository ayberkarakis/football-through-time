import Container from '../components/ui/Container.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import usePageTitle from '../hooks/usePageTitle.js'

export default function Sources() {
  usePageTitle('Sources')

  return (
    <>
      <PageHeader kicker="References" title="Sources" intro="Academic references and image credits." />
      <Container className="py-16">
        <p className="text-slate">Content for this page is coming in step 4.</p>
      </Container>
    </>
  )
}
