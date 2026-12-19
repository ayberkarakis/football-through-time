import Button from '../components/ui/Button.jsx'
import usePageTitle from '../hooks/usePageTitle.js'
import Container from '../components/ui/Container.jsx'
import PitchLines from '../components/ui/PitchLines.jsx'

export default function NotFound() {
  usePageTitle('Page not found')

  return (
    <div className="relative isolate flex min-h-[70svh] items-center overflow-hidden bg-navy py-20 text-cream">
      <PitchLines stripes className="absolute top-1/2 -right-1/4 -z-10 w-[130%] -translate-y-1/2 text-gold/20 lg:-right-10 lg:w-3/5" />
      <Container>
        <h1 className="text-hero">Page not found</h1>
        <p className="mt-6 text-lg">This page does not exist or has moved.</p>
        <Button to="/" variant="gold" className="mt-10">
          Back to home
        </Button>
      </Container>
    </div>
  )
}
