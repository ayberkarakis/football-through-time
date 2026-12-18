import { Link } from 'react-router'

const variants = {
  primary: 'border-forest bg-forest text-cream hover:bg-forest-dark',
  // For navy backgrounds.
  gold: 'border-gold bg-gold text-navy hover:border-gold-light hover:bg-gold-light',
  // Takes its color from the surrounding text, so it works on any background.
  outline: 'border-current hover:underline',
}

/** Renders a router link when `to` is given, otherwise a button. */
export default function Button({
  to,
  variant = 'primary',
  className = '',
  children,
  ...props
}) {
  const classes = `inline-flex min-h-12 items-center justify-center gap-2 border-2 px-6 py-2 font-semibold underline-offset-4 transition-colors disabled:pointer-events-none disabled:opacity-50 ${variants[variant]} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
}
