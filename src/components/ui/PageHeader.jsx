import Container from './Container.jsx'

/** Navy banner at the top of each inner page. */
export default function PageHeader({ kicker, title, intro }) {
  return (
    <section className="bg-navy py-16 text-cream sm:py-24">
      <Container>
        {kicker && (
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold">
            {kicker}
          </p>
        )}
        <h1 className="max-w-4xl text-hero">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed">{intro}</p>}
      </Container>
    </section>
  )
}
