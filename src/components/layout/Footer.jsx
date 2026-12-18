import { Link } from 'react-router'
import { navItems } from '../../data/navigation.js'
import Container from '../ui/Container.jsx'

export default function Footer() {
  return (
    <footer className="border-t-4 border-double border-gold bg-navy text-cream">
      <Container className="grid gap-10 py-14 md:grid-cols-2">
        <div>
          <p className="font-display text-2xl">Football Through Time</p>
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
