import Reveal from './Reveal'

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
      className={`group flex h-full flex-col rounded-lg border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/40 hover:shadow-xl hover:shadow-navy-950/5 ${className}`}
    >
      {Icon && (
        <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-md bg-navy-950 text-cyan-400 transition-colors duration-300 group-hover:bg-brand-500 group-hover:text-white">
          <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
        </span>
      )}
      <h3 className="text-lg font-bold text-navy-950">{title}</h3>
      {description && (
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{description}</p>
      )}
      {href && (
        <a
          href={href}
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 transition-colors hover:text-brand-500"
        >
          {linkLabel}
          <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
            &rarr;
          </span>
        </a>
      )}
    </Reveal>
  )
}
