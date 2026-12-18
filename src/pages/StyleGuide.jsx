import { ArrowRight } from 'lucide-react'
import pitch from '../assets/images/placeholder-pitch.svg'
import Button from '../components/ui/Button.jsx'
import Citation from '../components/ui/Citation.jsx'
import Container from '../components/ui/Container.jsx'
import Figure from '../components/ui/Figure.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import usePageTitle from '../hooks/usePageTitle.js'

// Design reference used during development. Not part of the site navigation.

const colors = [
  { name: 'Navy', hex: '#14213d', swatch: 'bg-navy', use: 'Text, dark sections' },
  { name: 'Cream', hex: '#f5efe0', swatch: 'bg-cream', use: 'Page background' },
  { name: 'Parchment', hex: '#e8dec6', swatch: 'bg-parchment', use: 'Panels' },
  { name: 'Forest', hex: '#1f4d36', swatch: 'bg-forest', use: 'Buttons, accents' },
  { name: 'Gold', hex: '#c2a14d', swatch: 'bg-gold', use: 'Accents on navy' },
  { name: 'Bronze', hex: '#735614', swatch: 'bg-bronze', use: 'Gold text on cream' },
  { name: 'Slate', hex: '#4a5266', swatch: 'bg-slate', use: 'Secondary text' },
]

const sampleSource = { id: 'sample', inText: 'Author, Year' }

export default function StyleGuide() {
  usePageTitle('Style guide')

  return (
    <>
      <section className="bg-navy py-20 text-cream sm:py-28">
        <Container>
          <h1 className="max-w-4xl text-hero">
            Football <span className="text-gold">Through</span> Time
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed">
            The design system: the colors, type and components that every page
            of the site is built from.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button to="/" variant="gold">
              Gold button <ArrowRight className="size-5" aria-hidden="true" />
            </Button>
            <Button to="/" variant="outline">
              Outline button
            </Button>
          </div>
        </Container>
      </section>

      <Container className="space-y-20 py-20">
        <section>
          <SectionHeading
            title="Colors"
            intro="Cream pages and navy features carry the site. Forest and gold are accents."
          />
          <ul className="mt-10 grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
            {colors.map(({ name, hex, swatch, use }) => (
              <li key={name}>
                <div className={`h-28 border border-navy/20 ${swatch}`} />
                <p className="mt-3 font-semibold">{name}</p>
                <p className="text-sm text-slate">{hex}</p>
                <p className="text-sm text-slate">{use}</p>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <SectionHeading title="Typography" />
          <div className="mt-10 grid gap-10 md:grid-cols-2">
            <div>
              <p className="font-display text-title">Gloock</p>
              <p className="mt-2 text-slate">Headlines, dates and large numbers</p>
              <p className="mt-6 font-display text-hero text-forest">1863</p>
              <p className="mt-4 font-display text-2xl">
                Beşiktaş, Fenerbahçe, Göztepe, Iğdır
              </p>
            </div>
            <div>
              <p className="text-title font-bold">Libre Franklin</p>
              <p className="mt-2 text-slate">Body text, labels and buttons</p>
              <p className="mt-6 text-lg leading-relaxed">
                Body text is short and generously spaced, so each page stays
                easy to scan. Citations look like this{' '}
                <Citation source={sampleSource} /> and link to the Sources page.
              </p>
              <p className="mt-4 font-semibold text-bronze">
                Bronze marks small highlights on cream.
              </p>
            </div>
          </div>
        </section>

        <section>
          <SectionHeading title="Buttons" />
          <div className="mt-10 flex flex-wrap gap-4">
            <Button>Primary</Button>
            <Button variant="outline">Outline</Button>
            <Button disabled>Disabled</Button>
          </div>
        </section>

        <section>
          <SectionHeading title="Images" />
          <Figure
            className="mt-10 max-w-3xl"
            src={pitch}
            alt="Illustration of a football pitch seen from above"
            width={1200}
            height={800}
            caption="Every image has a caption and a credit."
            credit="Placeholder drawn for this project."
          />
        </section>
      </Container>
    </>
  )
}
