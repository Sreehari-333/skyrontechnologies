import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import Reveal from './animations/Reveal'

export default function SectionCard({
  icon: Icon,
  title,
  description,
  href,
  linkLabel = 'Explore More',
  delay = 0,
  className = '',
}) {
  return (
    <Reveal
      delay={delay}
      className={`group flex h-full flex-col rounded-xl border border-line bg-ivory/85 p-6 shadow-sm transition-[border-color,box-shadow,background-color] duration-300 hover:-translate-y-1 hover:border-mint/70 hover:bg-ivory hover:shadow-xl hover:shadow-forest/10 ${className}`}
    >
      {Icon && (
        <span className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-forest text-mint transition-colors duration-300 group-hover:bg-mint group-hover:text-forest">
          <Icon className="h-5.5 w-5.5" strokeWidth={1.5} aria-hidden="true" />
        </span>
      )}
      <h3 className="font-display text-xl font-medium text-forest">{title}</h3>
      {description && (
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{description}</p>
      )}
      {href && (
        <Link
          to={href}
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-forest transition-colors hover:text-forest/70"
        >
          {linkLabel}
          <ArrowRight
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      )}
    </Reveal>
  )
}
