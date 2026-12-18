import Button from '../components/ui/Button.jsx'
import Container from '../components/ui/Container.jsx'

export default function NotFound() {
  return (
    <main className="flex min-h-svh items-center bg-navy py-20 text-cream">
      <Container>
        <h1 className="text-hero">Page not found</h1>
        <p className="mt-6 text-lg">This page does not exist or has moved.</p>
        <Button to="/" variant="gold" className="mt-10">
          Back to home
        </Button>
      </Container>
    </main>
  )
}
