import Reveal from './animations/Reveal'

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  dark = false,
  className = '',
}) {
  const alignCls = align === 'center' ? 'items-center text-center' : 'items-start text-left'
  return (
    <div className={`flex max-w-3xl flex-col gap-4 ${alignCls} ${className}`}>
      {eyebrow && (
        <Reveal as="span" y={16}>
          <span
            className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] ${
              dark ? 'text-mint' : 'text-forest'
            }`}
          >
            <span className={`h-px w-8 ${dark ? 'bg-mint' : 'bg-mint'}`} aria-hidden="true" />
            {eyebrow}
          </span>
        </Reveal>
      )}
      <Reveal as="h2" delay={80} y={24}>
        <span
          className={`font-display text-3xl font-medium tracking-tight sm:text-4xl ${
            dark ? 'text-ivory' : 'text-forest'
          }`}
        >
          {title}
        </span>
      </Reveal>
      {subtitle && (
        <Reveal as="p" delay={160} y={20}>
          <span
            className={`block text-base leading-relaxed sm:text-lg ${
              dark ? 'text-mist/80' : 'text-muted'
            }`}
          >
            {subtitle}
          </span>
        </Reveal>
      )}
    </div>
  )
}
