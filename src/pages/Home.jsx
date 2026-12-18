import Button from '../components/ui/Button.jsx'
import Container from '../components/ui/Container.jsx'

// Temporary page. Replaced in step 5.
export default function Home() {
  return (
    <main className="flex min-h-svh items-center bg-navy py-20 text-cream">
      <Container>
        <h1 className="text-hero">Football Through Time</h1>
        <Button to="/style-guide" variant="gold" className="mt-10">
          View the style guide
        </Button>
      </Container>
    </main>
  )
}
