/** Section title with a magazine-style double rule and an optional intro. */
export default function SectionHeading({ as: Heading = 'h2', title, intro }) {
  return (
    <header className="border-t-6 border-double border-current pt-5">
      <Heading className="text-title">{title}</Heading>
      {intro && <p className="mt-4 max-w-2xl text-lg leading-relaxed">{intro}</p>}
    </header>
  )
}
