import { ArrowDown } from 'lucide-react'
import { Link } from 'react-router'
import ThemeCard from '../components/society/ThemeCard.jsx'
import WomensFootballFeature from '../components/society/WomensFootballFeature.jsx'
import Container from '../components/ui/Container.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import { societyThemes } from '../data/society.js'
import usePageTitle from '../hooks/usePageTitle.js'

export default function Society() {
  usePageTitle('Society')

  return (
    <>
      <PageHeader
        kicker="Section 4"
        motif="stands"
        title="Football and Society"
        intro="Football is more than a game. It has reflected, and sometimes shaped, questions of national identity, politics, class, gender and globalization."
      />

      <Container className="py-12 sm:py-16">
        <Link
          to="/society#womens-football"
          className="mb-10 inline-flex items-center gap-2 font-semibold underline decoration-gold decoration-2 underline-offset-4 hover:decoration-current"
        >
          Jump to women&rsquo;s football and the 1921 ban
          <ArrowDown className="size-4" aria-hidden="true" />
        </Link>

        <div className="grid gap-6 md:grid-cols-2">
          {societyThemes.map((theme, index) => (
            <ThemeCard key={theme.id} theme={theme} number={index + 1} />
          ))}
        </div>
      </Container>

      <WomensFootballFeature />
    </>
  )
}
