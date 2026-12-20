import { Link } from 'react-router'

const variants = {
  primary:
    'bg-brand-500 text-white hover:bg-brand-600 shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40 hover:-translate-y-0.5',
  secondary:
    'bg-white/10 text-white ring-1 ring-white/25 backdrop-blur hover:bg-white/20 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-cyan-400/20',
  outline:
    'bg-transparent text-navy-900 ring-1 ring-navy-900/20 hover:ring-brand-500 hover:text-brand-600 hover:-translate-y-0.5',
  light:
    'bg-white text-navy-950 hover:bg-cyan-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-cyan-400/30',
}

export default function Button({
  to,
  href,
  variant = 'primary',
  className = '',
  children,
  ...props
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 ${variants[variant]} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }
  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
}
