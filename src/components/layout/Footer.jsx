import { Link } from 'react-router'
import { navItems } from '../../data/navigation.js'
import Container from '../ui/Container.jsx'
import { CenterCircle, FootballMark } from '../ui/Motifs.jsx'

export default function Footer() {
  return (
    <footer className="mown-stripes-dark relative isolate overflow-hidden border-t-4 border-double border-gold bg-navy text-cream">
      <CenterCircle className="absolute -right-6 -bottom-10 -z-10 h-72 w-auto text-gold/15" />
      <Container className="grid gap-10 py-14 md:grid-cols-2">
        <div>
          <p className="flex items-center gap-2 font-display text-2xl">
            <FootballMark className="size-7 text-gold" />
            Football Through Time
          </p>
          <p className="mt-3 max-w-sm leading-relaxed">
            An interactive history of football, from early ball games to the
            modern global game.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-1">
            {navItems.map(({ to, label }) => (
              <li key={to}>
                <Link
                  to={to}
                  className="inline-block py-2 underline-offset-4 hover:text-gold hover:underline"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
      <div className="border-t border-cream/20 py-5 text-sm">
        <Container>
          <p>
            HCIV102 course project. Sources and image credits are listed on the{' '}
            <Link to="/sources" className="underline underline-offset-4 hover:text-gold">
              Sources page
            </Link>
            .
          </p>
        </Container>
      </div>
    </footer>
  )
}
