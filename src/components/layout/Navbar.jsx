import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router'
import { navItems } from '../../data/navigation.js'
import Container from '../ui/Container.jsx'
import { FootballMark } from '../ui/Motifs.jsx'

const linkClasses = ({ isActive }) =>
  `block border-b-2 py-2 underline-offset-8 transition-colors hover:text-gold ${
    isActive ? 'border-gold text-gold' : 'border-transparent'
  }`

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  // Let Escape close the mobile menu.
  useEffect(() => {
    if (!open) return
    const onKeyDown = (event) => event.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className="mown-stripes-dark sticky top-0 z-50 border-b-4 border-double border-gold bg-navy text-cream">
      <Container className="flex h-16 items-center justify-between">
        <Link
          to="/"
          onClick={close}
          className="flex items-center gap-2 font-display text-xl"
        >
          <FootballMark className="size-7 text-gold" />
          Football Through Time
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-7 text-sm font-semibold uppercase tracking-wider">
            {navItems.map(({ to, label }) => (
              <li key={to}>
                <NavLink to={to} className={linkClasses}>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="-mr-2 grid size-12 place-items-center lg:hidden"
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </Container>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="border-t border-cream/20 bg-navy lg:hidden"
        >
          <Container>
            <ul className="py-3 text-lg font-semibold">
              {navItems.map(({ to, label }) => (
                <li key={to}>
                  <NavLink to={to} onClick={close} className={linkClasses}>
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </Container>
        </nav>
      )}
    </header>
  )
}
